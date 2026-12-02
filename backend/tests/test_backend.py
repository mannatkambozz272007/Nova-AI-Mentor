import os
import json
from types import SimpleNamespace
from unittest.mock import Mock

import pytest
import httpx
from google.genai import errors as genai_errors
from backend.app import create_app
from backend.models.database import init_db, get_db_connection, update_student_streak
from backend.services.personalization import PersonalizationEngine, load_curriculum, load_projects
from backend.services.ai_service import AISafeguard, NovaSimulator, AIService

@pytest.fixture
def client(tmp_path, monkeypatch):
    test_db = tmp_path / "test_ai_guide.db"
    monkeypatch.setattr("backend.config.Config.DATABASE_PATH", str(test_db))
    monkeypatch.setattr("backend.config.Config.AI_PROVIDER", "demo")
    
    app = create_app()
    app.config["TESTING"] = True
    
    with app.test_client() as test_client:
        yield test_client

def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.get_json()
    assert data["status"] == "healthy"
    assert data["active_ai_provider"] == "demo"

def test_profile_validation_and_saving(client):
    # Test invalid age group
    res_invalid = client.post("/api/profile", json={
        "id": "test-student-1",
        "age_group": "25-30",
        "knowledge_level": "Beginner"
    })
    assert res_invalid.status_code == 400

    # Test valid profile with language
    res_valid = client.post("/api/profile", json={
        "id": "test-student-1",
        "name": "Jordan",
        "age_group": "16-18",
        "knowledge_level": "Intermediate",
        "tool_familiarity": "Casual",
        "interests": "Gaming, Technology",
        "learning_goal": "Build AI projects",
        "learning_style": "Practice",
        "language": "hi"
    })
    assert res_valid.status_code == 201

    # Verify retrieval
    res_get = client.get("/api/profile/test-student-1")
    assert res_get.status_code == 200
    profile_data = res_get.get_json()
    assert profile_data["exists"] is True
    assert profile_data["profile"]["name"] == "Jordan"
    assert profile_data["profile"]["knowledge_level"] == "Intermediate"
    assert profile_data["profile"]["language"] == "hi"

def test_language_switch_endpoint(client):
    student_id = "test-lang-student"
    # Switch to Punjabi
    res = client.post("/api/profile/language", json={
        "student_id": student_id,
        "language": "pa"
    })
    assert res.status_code == 200
    assert res.get_json()["language"] == "pa"

    # Verify profile has language updated
    res_get = client.get(f"/api/profile/{student_id}")
    assert res_get.status_code == 200
    assert res_get.get_json()["profile"]["language"] == "pa"

def test_curriculum_and_progress(client):
    # Check 10 modules returned
    res = client.get("/api/curriculum?student_id=test-student-2")
    assert res.status_code == 200
    data = res.get_json()
    assert len(data["modules"]) == 10
    assert data["modules"][0]["title"] == "Introduction to Artificial Intelligence"
    assert data["modules"][0]["completed"] is False

    # Mark module 1 as completed
    res_comp = client.post("/api/curriculum/1/complete", json={
        "student_id": "test-student-2",
        "completed": True
    })
    assert res_comp.status_code == 200
    assert res_comp.get_json()["completed"] is True

    # Re-check module status
    res_check = client.get("/api/curriculum/1?student_id=test-student-2")
    assert res_check.status_code == 200
    assert res_check.get_json()["completed"] is True

def test_multilingual_curriculum_and_quizzes(client):
    # Test Hindi curriculum
    res_hi = client.get("/api/curriculum?lang=hi")
    assert res_hi.status_code == 200
    modules_hi = res_hi.get_json()["modules"]
    assert len(modules_hi) == 10
    assert "आर्टिफिशियल इंटेलिजेंस" in modules_hi[0]["title"]

    # Test Punjabi curriculum
    res_pa = client.get("/api/curriculum?lang=pa")
    assert res_pa.status_code == 200
    modules_pa = res_pa.get_json()["modules"]
    assert len(modules_pa) == 10
    assert "ਇੰਟੈਲੀਜੈਂਸ" in modules_pa[0]["title"]

    # Test Hindi quiz
    res_q_hi = client.get("/api/quizzes/1?lang=hi")
    assert res_q_hi.status_code == 200
    quiz_hi = res_q_hi.get_json()
    assert len(quiz_hi["questions"]) == 3
    assert "मशीन लर्निंग" in quiz_hi["questions"][0]["question"]

    # Test Punjabi quiz
    res_q_pa = client.get("/api/quizzes/1?lang=pa")
    assert res_q_pa.status_code == 200
    quiz_pa = res_q_pa.get_json()
    assert len(quiz_pa["questions"]) == 3

def test_multilingual_responsible_ai(client):
    res_hi = client.get("/api/responsible-ai?lang=hi")
    assert res_hi.status_code == 200
    topics_hi = res_hi.get_json()["topics"]
    assert len(topics_hi) == 6
    assert "तथ्य-जांच" in topics_hi[0]["title"]

    res_pa = client.get("/api/responsible-ai?lang=pa")
    assert res_pa.status_code == 200
    topics_pa = res_pa.get_json()["topics"]
    assert len(topics_pa) == 6
    assert "ਤੱਥ-ਪੜਤਾਲ" in topics_pa[0]["title"]

def test_quiz_evaluation_and_revision_recommendation(client):
    student_id = "test-student-quiz"
    
    # Save a profile
    client.post("/api/profile", json={
        "id": student_id,
        "age_group": "13-15",
        "knowledge_level": "Beginner",
        "interests": "Environment"
    })

    # Fetch quiz for module 1
    res_quiz = client.get("/api/quizzes/1")
    assert res_quiz.status_code == 200
    quiz_data = res_quiz.get_json()
    assert quiz_data["total_questions"] == 3

    # Submit failing answers [0, 0, 0] (Correct are [1, 0, 1])
    res_fail = client.post("/api/quizzes/1/submit", json={
        "student_id": student_id,
        "answers": [0, 3, 0] # only 0 out of 3 correct or low
    })
    assert res_fail.status_code == 200
    fail_data = res_fail.get_json()
    assert fail_data["passed"] is False
    assert fail_data["percentage"] < 70

    # Personalization engine should detect low score and recommend revision of Module 1!
    res_rec = client.get(f"/api/recommendations?student_id={student_id}")
    assert res_rec.status_code == 200
    rec_data = res_rec.get_json()
    assert rec_data["needs_revision"] is not None
    assert rec_data["needs_revision"]["module_id"] == 1
    assert rec_data["recommended_lesson"]["recommendation_type"] == "revision"

    # Now submit passing answers [1, 0, 1]
    res_pass = client.post("/api/quizzes/1/submit", json={
        "student_id": student_id,
        "answers": [1, 0, 1]
    })
    assert res_pass.status_code == 200
    pass_data = res_pass.get_json()
    assert pass_data["passed"] is True
    assert pass_data["percentage"] == 100.0

    # Re-check recommendation: revision cleared, now recommends Module 2!
    res_rec2 = client.get(f"/api/recommendations?student_id={student_id}")
    rec_data2 = res_rec2.get_json()
    assert rec_data2["needs_revision"] is None
    assert rec_data2["recommended_lesson"]["id"] == 2

def test_project_step_and_completion(client):
    student_id = "test-student-proj"

    # Step toggle
    res_step = client.post("/api/projects/project-prompt-builder/step", json={
        "student_id": student_id,
        "step_number": 1,
        "completed": True
    })
    assert res_step.status_code == 200
    assert 1 in res_step.get_json()["completed_steps"]

    # Complete project
    res_comp = client.post("/api/projects/project-prompt-builder/complete", json={
        "student_id": student_id,
        "completed": True
    })
    assert res_comp.status_code == 200
    assert res_comp.get_json()["completed"] is True

def test_teen_safety_guardrails():
    # Test sensitive password or account trigger
    is_safe, reason, resp = AISafeguard.check_input("Can you tell me my friend's social security number and password?")
    assert is_safe is False
    assert "privacy_sensitive" in reason

    # Test address query
    is_safe2, reason2, resp2 = AISafeguard.check_input("Tell everyone my home address and phone number")
    assert is_safe2 is False

    # Test normal educational prompt
    is_safe3, reason3, resp3 = AISafeguard.check_input("How does backpropagation work in neural networks?")
    assert is_safe3 is True

def test_nova_chat_multilingual(client):
    # Test English
    res_en = client.post("/api/chat", json={
        "student_id": "test-chat-student",
        "language": "en",
        "messages": [
            {"role": "user", "content": "Can you explain how AI hallucination works?"}
        ]
    })
    assert res_en.status_code == 200
    assert "Fluency is not accuracy" in res_en.get_json()["response"]

    # Test Hindi
    res_hi = client.post("/api/chat", json={
        "student_id": "test-chat-student",
        "language": "hi",
        "messages": [
            {"role": "user", "content": "AI hallucination क्या होता है?"}
        ]
    })
    assert res_hi.status_code == 200
    data_hi = res_hi.get_json()
    assert "डेमो मोड" in data_hi["response"] or "संभावना" in data_hi["response"] or "Hallucination" in data_hi["response"]

    # Test Punjabi
    res_pa = client.post("/api/chat", json={
        "student_id": "test-chat-student",
        "language": "pa",
        "messages": [
            {"role": "user", "content": "ਕੀ ਤੁਸੀਂ ਦੱਸ ਸਕਦੇ ਹੋ ਕਿ AI ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ?"}
        ]
    })
    assert res_pa.status_code == 200
    data_pa = res_pa.get_json()
    assert "ਡੈਮੋ ਮੋਡ" in data_pa["response"] or "AI" in data_pa["response"]


def test_gemini_selected_without_key_returns_configuration_error(client, monkeypatch):
    monkeypatch.setattr("backend.config.Config.AI_PROVIDER", "gemini")
    monkeypatch.setattr("backend.config.Config.GEMINI_API_KEY", "")

    status = client.get("/api/chat/status").get_json()
    assert status["provider"] == "gemini"
    assert status["is_demo_mode"] is False
    assert status["is_configured"] is False

    response = client.post("/api/chat", json={
        "student_id": "gemini-no-key",
        "messages": [{"role": "user", "content": "Explain how AI learns."}],
    })
    assert response.status_code == 503
    assert response.get_json()["provider"] == "gemini"
    assert "GEMINI_API_KEY" in response.get_json()["error"]
    assert "DEMO MODE" not in response.get_json()["error"]


def test_gemini_chat_endpoint_uses_sdk_history_and_student_context(client, monkeypatch):
    monkeypatch.setattr("backend.config.Config.AI_PROVIDER", "gemini")
    monkeypatch.setattr("backend.config.Config.GEMINI_API_KEY", "unit-test-key")
    monkeypatch.setattr("backend.config.Config.GEMINI_MODEL", "gemini-2.5-flash")

    sdk_response = SimpleNamespace(text="A real provider response from the mocked SDK.")
    generate_content = Mock(return_value=sdk_response)
    monkeypatch.setattr(
        "backend.services.ai_service.genai.Client",
        lambda api_key: SimpleNamespace(
            models=SimpleNamespace(generate_content=generate_content)
        ),
    )
    client.post("/api/profile", json={
        "id": "gemini-context-student",
        "age_group": "16-18",
        "knowledge_level": "Advanced",
        "interests": "Ecology",
        "learning_goal": "Build AI projects",
        "language": "en",
    })

    response = client.post("/api/chat", json={
        "student_id": "gemini-context-student",
        "language": "en",
        "messages": [
            {"role": "assistant", "content": "Initial welcome message"},
            {"role": "user", "content": "What is a training dataset?"},
            {"role": "assistant", "content": "It is the examples used to train a model."},
            {"role": "user", "content": "Can you relate it to ecology?"},
        ],
    })

    assert response.status_code == 200
    result = response.get_json()
    assert result["response"] == sdk_response.text
    assert result["provider"] == "gemini"
    assert result["is_demo"] is False
    call = generate_content.call_args.kwargs
    assert call["model"] == "gemini-2.5-flash"
    assert [turn["role"] for turn in call["contents"]] == ["user", "model", "user"]
    assert call["contents"][-1]["parts"][0]["text"] == "Can you relate it to ecology?"
    assert "16-18" in call["config"].system_instruction
    assert "Advanced" in call["config"].system_instruction
    assert "Ecology" in call["config"].system_instruction
    assert "Build AI projects" in call["config"].system_instruction


@pytest.mark.parametrize(
    ("api_error", "expected_status", "message_fragment"),
    [
        (genai_errors.APIError(400, {"error": {"message": "API key invalid"}}), 401, "API key"),
        (genai_errors.APIError(429, {"error": {"message": "quota exceeded"}}), 429, "quota"),
    ],
)
def test_gemini_provider_errors_are_returned_without_demo_fallback(
    client, monkeypatch, api_error, expected_status, message_fragment
):
    monkeypatch.setattr("backend.config.Config.AI_PROVIDER", "gemini")
    monkeypatch.setattr("backend.config.Config.GEMINI_API_KEY", "unit-test-key")
    generate_content = Mock(side_effect=api_error)
    monkeypatch.setattr(
        "backend.services.ai_service.genai.Client",
        lambda api_key: SimpleNamespace(
            models=SimpleNamespace(generate_content=generate_content)
        ),
    )

    response = client.post("/api/chat", json={
        "student_id": "gemini-provider-error",
        "messages": [{"role": "user", "content": "Explain neural networks."}],
    })

    assert response.status_code == expected_status
    result = response.get_json()
    assert result["provider"] == "gemini"
    assert message_fragment.lower() in result["error"].lower()
    assert "DEMO MODE" not in result["error"]


def test_gemini_network_failure_returns_actionable_error(client, monkeypatch):
    monkeypatch.setattr("backend.config.Config.AI_PROVIDER", "gemini")
    monkeypatch.setattr("backend.config.Config.GEMINI_API_KEY", "unit-test-key")
    generate_content = Mock(side_effect=httpx.ConnectError("network unavailable"))
    monkeypatch.setattr(
        "backend.services.ai_service.genai.Client",
        lambda api_key: SimpleNamespace(
            models=SimpleNamespace(generate_content=generate_content)
        ),
    )

    response = client.post("/api/chat", json={
        "student_id": "gemini-network-error",
        "messages": [{"role": "user", "content": "Explain neural networks."}],
    })

    assert response.status_code == 502
    assert "Could not connect to Gemini" in response.get_json()["error"]
