import json
from pathlib import Path
from backend.models.database import get_db_connection

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

def load_curriculum(lang: str = "en"):
    lang = (lang or "en").lower().strip()
    file_map = {
        "hi": DATA_DIR / "curriculum_hi.json",
        "pa": DATA_DIR / "curriculum_pa.json",
        "en": DATA_DIR / "curriculum.json"
    }
    path = file_map.get(lang, file_map["en"])
    if not path.exists():
        path = file_map["en"]
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def load_projects(lang: str = "en"):
    lang = (lang or "en").lower().strip()
    file_map = {
        "hi": DATA_DIR / "projects_hi.json",
        "pa": DATA_DIR / "projects_pa.json",
        "en": DATA_DIR / "projects.json"
    }
    path = file_map.get(lang, file_map["en"])
    if not path.exists():
        path = file_map["en"]
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

class PersonalizationEngine:
    """
    Transparent, rule-based recommendation and personalization engine for AI Guide.
    Adapts learning paths based on learner profile, completed modules, quiz scores, student interests, and preferred language.
    """

    @classmethod
    def get_recommendations(cls, student_id: str, lang: str = None):
        conn = get_db_connection()
        cursor = conn.cursor()

        # Fetch student profile
        cursor.execute("SELECT * FROM student_profiles WHERE id = ?", (student_id,))
        profile_row = cursor.fetchone()
        
        # Default profile if not found
        profile = dict(profile_row) if profile_row else {
            "id": student_id,
            "name": "Explorer",
            "age_group": "13-15",
            "knowledge_level": "Beginner",
            "interests": "Technology",
            "learning_goal": "Understand AI",
            "learning_style": "Mixed",
            "language": "en",
            "current_streak": 1
        }

        # Effective language: passed parameter takes priority, then profile
        selected_lang = (lang or profile.get("language") or "en").lower().strip()
        if selected_lang not in ["en", "hi", "pa"]:
            selected_lang = "en"

        # Fetch completed modules
        cursor.execute("SELECT module_id FROM lesson_progress WHERE student_id = ? AND completed = 1", (student_id,))
        completed_module_ids = {row["module_id"] for row in cursor.fetchall()}

        # Fetch quiz attempts (most recent per module)
        cursor.execute("""
            SELECT module_id, percentage, passed, attempted_at
            FROM quiz_attempts
            WHERE student_id = ?
            ORDER BY attempted_at DESC
        """, (student_id,))
        all_attempts = cursor.fetchall()
        
        # Get latest quiz result per module
        latest_quiz_by_module = {}
        for attempt in all_attempts:
            m_id = attempt["module_id"]
            if m_id not in latest_quiz_by_module:
                latest_quiz_by_module[m_id] = {
                    "percentage": attempt["percentage"],
                    "passed": bool(attempt["passed"])
                }

        # Fetch project progress
        cursor.execute("SELECT project_id, completed FROM project_progress WHERE student_id = ?", (student_id,))
        project_progress_rows = cursor.fetchall()
        completed_project_ids = {row["project_id"] for row in project_progress_rows if row["completed"] == 1}

        conn.close()

        curriculum = load_curriculum(selected_lang)
        projects = load_projects(selected_lang)

        # Step 1: Check if any completed module had a failed or low quiz score (< 70%)
        needs_revision = None
        for module in curriculum:
            m_id = module["id"]
            if m_id in latest_quiz_by_module:
                score_info = latest_quiz_by_module[m_id]
                if score_info["percentage"] < 70 or not score_info["passed"]:
                    if selected_lang == "hi":
                        reason = f"आपने इस मॉड्यूल की क्विज में {int(score_info['percentage'])}% स्कोर किया है। आगे बढ़ने से पहले उदाहरणों की समीक्षा करना और पुनः प्रयास करना आपकी समझ को मजबूत करेगा।"
                    elif selected_lang == "pa":
                        reason = f"ਤੁਸੀਂ ਇਸ ਮੋਡੀਊਲ ਦੀ ਕੁਇਜ਼ ਵਿੱਚ {int(score_info['percentage'])}% ਸਕੋਰ ਕੀਤਾ ਹੈ। ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਉਦਾਹਰਣਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰਨਾ ਅਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰਨਾ ਤੁਹਾਡੀ ਸਮਝ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰੇਗਾ।"
                    else:
                        reason = f"You scored {int(score_info['percentage'])}% on the quiz for this module. Reviewing the worked examples and retrying will reinforce your understanding before moving ahead."

                    needs_revision = {
                        "module_id": m_id,
                        "title": module["title"],
                        "score": score_info["percentage"],
                        "reason": reason
                    }
                    break

        # Step 2: Determine recommended next lesson
        recommended_lesson = None
        if needs_revision:
            # Point to revision module
            for module in curriculum:
                if module["id"] == needs_revision["module_id"]:
                    recommended_lesson = {
                        **module,
                        "recommendation_type": "revision",
                        "recommendation_reason": needs_revision["reason"]
                    }
                    break
        else:
            # Check goal affinity if beginner or intermediate
            goal = profile.get("learning_goal", "")
            goal_module_id = None
            if "prompt" in goal.lower() and 5 not in completed_module_ids:
                goal_module_id = 5
            elif "project" in goal.lower() and 10 not in completed_module_ids and len(completed_module_ids) >= 2:
                goal_module_id = 10
            elif "tool" in goal.lower() and 9 not in completed_module_ids:
                goal_module_id = 9

            if goal_module_id:
                for module in curriculum:
                    if module["id"] == goal_module_id:
                        if selected_lang == "hi":
                            goal_reason = f"यह सीधे आपके मुख्य लक्ष्य '{goal}' से मेल खाता है। क्या आप सीखने के लिए तैयार हैं?"
                        elif selected_lang == "pa":
                            goal_reason = f"ਇਹ ਸਿੱਧਾ ਤੁਹਾਡੇ ਮੁੱਖ ਟੀਚੇ '{goal}' ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ। ਕੀ ਤੁਸੀਂ ਸਿੱਖਣ ਲਈ ਤਿਆਰ ਹੋ?"
                        else:
                            goal_reason = f"Aligns directly with your primary goal: '{goal}'. Ready to dive in?"
                        recommended_lesson = {
                            **module,
                            "recommendation_type": "goal_aligned",
                            "recommendation_reason": goal_reason
                        }
                        break

            # If no specific goal jump or target already completed, find next uncompleted module sequentially
            if not recommended_lesson:
                for module in curriculum:
                    if module["id"] not in completed_module_ids:
                        if selected_lang == "hi":
                            seq_reason = f"आपकी AI यात्रा का अगला कदम! पिछले सिद्धांतों पर आधारित '{module['title']}' में महारत हासिल करें।"
                        elif selected_lang == "pa":
                            seq_reason = f"ਤੁਹਾਡੀ AI ਯਾਤਰਾ ਦਾ ਅਗਲਾ ਕਦਮ! ਪਿਛਲੇ ਸੰਕਲਪਾਂ 'ਤੇ ਆਧਾਰਿਤ '{module['title']}' ਵਿੱਚ ਮੁਹਾਰਤ ਹਾਸਲ ਕਰੋ।"
                        else:
                            seq_reason = f"Next step on your AI journey! Master {module['title']} to build on previous concepts."
                        recommended_lesson = {
                            **module,
                            "recommendation_type": "sequential",
                            "recommendation_reason": seq_reason
                        }
                        break

            # If all modules are completed!
            if not recommended_lesson and curriculum:
                if selected_lang == "hi":
                    all_done_reason = "बधाई हो! आपने सभी 10 मॉड्यूल पूरे कर लिए हैं! प्रोजेक्ट लैब में अपनी विशेषज्ञता को और गहरा करें।"
                elif selected_lang == "pa":
                    all_done_reason = "ਵਧਾਈਆਂ! ਤੁਸੀਂ ਸਾਰੇ 10 ਮੋਡੀਊਲ ਪੂਰੇ ਕਰ ਲਏ ਹਨ! ਪ੍ਰੋਜੈਕਟ ਲੈਬ ਵਿੱਚ ਆਪਣੀ ਮੁਹਾਰਤ ਨੂੰ ਹੋਰ ਡੂੰਘਾ ਕਰੋ।"
                else:
                    all_done_reason = "Congratulations! You have completed all 10 modules! Deepen your expertise in the Project Lab."
                recommended_lesson = {
                    **curriculum[-1],
                    "recommendation_type": "all_completed",
                    "recommendation_reason": all_done_reason
                }

        # Step 3: Recommend Project based on interests and completed modules
        interests = profile.get("interests", "").lower()
        recommended_projects = []

        for p in projects:
            score = 0
            # Interest matching
            if "environment" in interests and "environment" in p["id"]:
                score += 3
            if "game" in interests and ("classification" in p["id"] or "prompt" in p["id"]):
                score += 2
            if "art" in interests and "prompt" in p["id"]:
                score += 3
            if "tech" in interests and ("classification" in p["id"] or "fact-checker" in p["id"]):
                score += 2
            if "education" in interests and ("study-planner" in p["id"] or "fact-checker" in p["id"]):
                score += 3
            
            # Difficulty matching
            if profile.get("knowledge_level") == "Beginner" and p["difficulty"] == "Beginner":
                score += 2
            elif profile.get("knowledge_level") == "Advanced" and p["difficulty"] == "Advanced":
                score += 2
            elif profile.get("knowledge_level") == "Intermediate":
                score += 1

            is_done = p["id"] in completed_project_ids
            recommended_projects.append({
                **p,
                "relevance_score": score,
                "is_completed": is_done
            })

        # Sort projects by incomplete first, then relevance score
        recommended_projects.sort(key=lambda x: (x["is_completed"], -x["relevance_score"]))

        # Step 4: Calculate Badges & Achievements in selected language
        badges = cls.calculate_badges(
            completed_module_ids=completed_module_ids,
            latest_quizzes=latest_quiz_by_module,
            completed_project_ids=completed_project_ids,
            streak=profile.get("current_streak", 1),
            lang=selected_lang
        )

        # Step 5: Overall Progress Statistics
        total_modules = len(curriculum)
        completed_count = len(completed_module_ids)
        progress_percentage = round((completed_count / total_modules) * 100, 1) if total_modules > 0 else 0

        quiz_scores = [v["percentage"] for v in latest_quiz_by_module.values()]
        avg_quiz_score = round(sum(quiz_scores) / len(quiz_scores), 1) if quiz_scores else 0

        return {
            "student_profile": profile,
            "recommended_lesson": recommended_lesson,
            "needs_revision": needs_revision,
            "recommended_projects": recommended_projects[:3],
            "progress_percentage": progress_percentage,
            "completed_modules_count": completed_count,
            "total_modules_count": total_modules,
            "completed_module_ids": list(completed_module_ids),
            "average_quiz_score": avg_quiz_score,
            "current_streak": profile.get("current_streak", 1),
            "badges": badges,
            "language": selected_lang
        }

    @classmethod
    def calculate_badges(cls, completed_module_ids, latest_quizzes, completed_project_ids, streak, lang: str = "en"):
        """Calculates earned and locked badges from real state with localized titles and descriptions."""
        lang = (lang or "en").lower().strip()

        BADGE_INFO = {
            "badge-first-step": {
                "icon": "Footprints",
                "en": ("First Step", "Complete your first lesson in AI Guide."),
                "hi": ("पहला कदम (First Step)", "AI Guide में अपना पहला पाठ पूरा करें।"),
                "pa": ("ਪਹਿਲਾ ਕਦਮ (First Step)", "AI Guide ਵਿੱਚ ਆਪਣਾ ਪਹਿਲਾ ਸਬਕ ਪੂਰਾ ਕਰੋ।")
            },
            "badge-prompt-crafter": {
                "icon": "Terminal",
                "en": ("Prompt Crafter", "Master Module 5 (Prompt Engineering) or finish the Prompt Builder project."),
                "hi": ("प्रॉम्प्ट निर्माता (Prompt Crafter)", "मॉड्यूल 5 (प्रॉम्प्ट इंजीनियरिंग) पूरा करें या प्रॉम्प्ट बिल्डर प्रोजेक्ट पूरा करें।"),
                "pa": ("ਪ੍ਰੋਂਪਟ ਸਿਰਜਣਹਾਰ (Prompt Crafter)", "ਮੋਡੀਊਲ 5 (ਪ੍ਰੋਂਪਟ ਇੰਜੀਨੀਅਰਿੰਗ) ਪੂਰਾ ਕਰੋ ਜਾਂ ਪ੍ਰੋਂਪਟ ਬਿਲਡਰ ਪ੍ਰੋਜੈਕਟ ਮੁਕੰਮਲ ਕਰੋ।")
            },
            "badge-fact-detective": {
                "icon": "SearchCheck",
                "en": ("Fact Detective", "Complete Module 7 or build the AI Fact-Checking Assistant."),
                "hi": ("तथ्य जासूस (Fact Detective)", "मॉड्यूल 7 पूरा करें या AI तथ्य-जांच सहायक प्रोजेक्ट बनाएं।"),
                "pa": ("ਤੱਥ ਜਾਸੂਸ (Fact Detective)", "ਮੋਡੀਊਲ 7 ਪੂਰਾ ਕਰੋ ਜਾਂ AI ਤੱਥ-ਪੜਤਾਲ ਸਹਾਇਕ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।")
            },
            "badge-ethics-guardian": {
                "icon": "ShieldCheck",
                "en": ("Ethics Guardian", "Complete Module 8 on Responsible and Ethical AI."),
                "hi": ("नैतिकता संरक्षक (Ethics Guardian)", "जिम्मेदार और नैतिक AI पर मॉड्यूल 8 पूरा करें।"),
                "pa": ("ਨੈਤਿਕਤਾ ਰਖਵਾਲਾ (Ethics Guardian)", "ਜ਼ਿੰਮੇਵਾਰ ਅਤੇ ਨੈਤਿਕ AI 'ਤੇ ਮੋਡੀਊਲ 8 ਪੂਰਾ ਕਰੋ।")
            },
            "badge-quiz-ace": {
                "icon": "Award",
                "en": ("Quiz Ace", "Score 100% on any module knowledge check."),
                "hi": ("क्विज चैंपियन (Quiz Ace)", "किसी भी मॉड्यूल की क्विज में 100% स्कोर करें।"),
                "pa": ("ਕੁਇਜ਼ ਚੈਂਪੀਅਨ (Quiz Ace)", "ਕਿਸੇ ਵੀ ਮੋਡੀਊਲ ਦੀ ਕੁਇਜ਼ ਵਿੱਚ 100% ਸਕੋਰ ਕਰੋ।")
            },
            "badge-streak-keeper": {
                "icon": "Flame",
                "en": ("Consistent Learner", "Maintain a learning streak of at least 3 active days."),
                "hi": ("निरंतर शिक्षार्थी (Consistent Learner)", "कम से कम 3 सक्रिय दिनों का लर्निंग स्ट्रीक बनाए रखें।"),
                "pa": ("ਨਿਰੰਤਰ ਸਿੱਖਿਆਰਥੀ (Consistent Learner)", "ਘੱਟੋ-ਘੱਟ 3 ਸਰਗਰਮ ਦਿਨਾਂ ਦਾ ਲਰਨਿੰਗ ਸਟ੍ਰੀਕ ਬਣਾਈ ਰੱਖੋ।")
            },
            "badge-project-pioneer": {
                "icon": "Hammer",
                "en": ("Project Pioneer", "Complete your first practical project in the Project Lab."),
                "hi": ("प्रोजेक्ट पायनियर (Project Pioneer)", "प्रोजेक्ट लैब में अपना पहला व्यावहारिक प्रोजेक्ट पूरा करें।"),
                "pa": ("ਪ੍ਰੋਜੈਕਟ ਮੋਹਰੀ (Project Pioneer)", "ਪ੍ਰੋਜੈਕਟ ਲੈਬ ਵਿੱਚ ਆਪਣਾ ਪਹਿਲਾ ਵਿਹਾਰਕ ਪ੍ਰੋਜੈਕਟ ਮੁਕੰਮਲ ਕਰੋ।")
            },
            "badge-ai-creator": {
                "icon": "GraduationCap",
                "en": ("Certified AI Scholar", "Complete all 10 core curriculum modules."),
                "hi": ("प्रमाणित AI विद्वान (Certified AI Scholar)", "सभी 10 मुख्य पाठ्यक्रम मॉड्यूल पूरे करें।"),
                "pa": ("ਪ੍ਰਮਾਣਿਤ AI ਵਿਦਵਾਨ (Certified AI Scholar)", "ਸਾਰੇ 10 ਮੁੱਖ ਪਾਠਕ੍ਰਮ ਮੋਡੀਊਲ ਪੂਰੇ ਕਰੋ।")
            }
        }

        all_badges = [
            {
                "id": "badge-first-step",
                "name": BADGE_INFO["badge-first-step"].get(lang, BADGE_INFO["badge-first-step"]["en"])[0],
                "description": BADGE_INFO["badge-first-step"].get(lang, BADGE_INFO["badge-first-step"]["en"])[1],
                "icon": BADGE_INFO["badge-first-step"]["icon"],
                "earned": len(completed_module_ids) >= 1
            },
            {
                "id": "badge-prompt-crafter",
                "name": BADGE_INFO["badge-prompt-crafter"].get(lang, BADGE_INFO["badge-prompt-crafter"]["en"])[0],
                "description": BADGE_INFO["badge-prompt-crafter"].get(lang, BADGE_INFO["badge-prompt-crafter"]["en"])[1],
                "icon": BADGE_INFO["badge-prompt-crafter"]["icon"],
                "earned": (5 in completed_module_ids) or ("project-prompt-builder" in completed_project_ids)
            },
            {
                "id": "badge-fact-detective",
                "name": BADGE_INFO["badge-fact-detective"].get(lang, BADGE_INFO["badge-fact-detective"]["en"])[0],
                "description": BADGE_INFO["badge-fact-detective"].get(lang, BADGE_INFO["badge-fact-detective"]["en"])[1],
                "icon": BADGE_INFO["badge-fact-detective"]["icon"],
                "earned": (7 in completed_module_ids) or ("project-fact-checker" in completed_project_ids)
            },
            {
                "id": "badge-ethics-guardian",
                "name": BADGE_INFO["badge-ethics-guardian"].get(lang, BADGE_INFO["badge-ethics-guardian"]["en"])[0],
                "description": BADGE_INFO["badge-ethics-guardian"].get(lang, BADGE_INFO["badge-ethics-guardian"]["en"])[1],
                "icon": BADGE_INFO["badge-ethics-guardian"]["icon"],
                "earned": 8 in completed_module_ids
            },
            {
                "id": "badge-quiz-ace",
                "name": BADGE_INFO["badge-quiz-ace"].get(lang, BADGE_INFO["badge-quiz-ace"]["en"])[0],
                "description": BADGE_INFO["badge-quiz-ace"].get(lang, BADGE_INFO["badge-quiz-ace"]["en"])[1],
                "icon": BADGE_INFO["badge-quiz-ace"]["icon"],
                "earned": any(q["percentage"] >= 100 for q in latest_quizzes.values())
            },
            {
                "id": "badge-streak-keeper",
                "name": BADGE_INFO["badge-streak-keeper"].get(lang, BADGE_INFO["badge-streak-keeper"]["en"])[0],
                "description": BADGE_INFO["badge-streak-keeper"].get(lang, BADGE_INFO["badge-streak-keeper"]["en"])[1],
                "icon": BADGE_INFO["badge-streak-keeper"]["icon"],
                "earned": streak >= 3
            },
            {
                "id": "badge-project-pioneer",
                "name": BADGE_INFO["badge-project-pioneer"].get(lang, BADGE_INFO["badge-project-pioneer"]["en"])[0],
                "description": BADGE_INFO["badge-project-pioneer"].get(lang, BADGE_INFO["badge-project-pioneer"]["en"])[1],
                "icon": BADGE_INFO["badge-project-pioneer"]["icon"],
                "earned": len(completed_project_ids) >= 1
            },
            {
                "id": "badge-ai-creator",
                "name": BADGE_INFO["badge-ai-creator"].get(lang, BADGE_INFO["badge-ai-creator"]["en"])[0],
                "description": BADGE_INFO["badge-ai-creator"].get(lang, BADGE_INFO["badge-ai-creator"]["en"])[1],
                "icon": BADGE_INFO["badge-ai-creator"]["icon"],
                "earned": len(completed_module_ids) >= 10
            }
        ]
        return all_badges
