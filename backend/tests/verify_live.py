import requests

base = 'http://127.0.0.1:5000'

def run_checks():
    print("Testing live AI Guide server...")

    # 1. Root frontend
    r = requests.get(base + '/')
    assert r.status_code == 200
    assert 'AI Guide' in r.text
    print("[OK] [PASS] Root frontend served successfully (HTML with React root)")

    # 2. Health
    r = requests.get(base + '/api/health')
    assert r.status_code == 200
    assert r.json()['status'] == 'healthy'
    print(f"[OK] [PASS] Health check passed: {r.json()}")

    # 3. Curriculum
    r = requests.get(base + '/api/curriculum')
    assert r.status_code == 200
    modules = r.json()['modules']
    assert len(modules) == 10
    print(f"[OK] [PASS] Curriculum loaded: {len(modules)} modules")

    # 4. Quizzes
    r = requests.get(base + '/api/quizzes/1')
    assert r.status_code == 200
    quiz = r.json()
    assert quiz['total_questions'] == 3
    print(f"[OK] [PASS] Quiz 1 loaded: {quiz['title']} ({quiz['total_questions']} questions)")

    # 5. Projects
    r = requests.get(base + '/api/projects')
    assert r.status_code == 200
    projects = r.json()['projects']
    assert len(projects) == 5
    print(f"[OK] [PASS] Project Lab loaded: {len(projects)} practical projects")

    # 6. Recommendations
    r = requests.get(base + '/api/recommendations')
    assert r.status_code == 200
    rec = r.json()
    assert rec['recommended_lesson'] is not None
    print(f"[OK] [PASS] Recommendations engine active. Next lesson: {rec['recommended_lesson']['title']}")

    # 7. Chat uses whichever provider is explicitly configured.
    status = requests.get(base + '/api/chat/status')
    assert status.status_code == 200
    configured_provider = status.json()['provider']
    r = requests.post(base + '/api/chat', json={
        'student_id': 'guest-student',
        'messages': [{'role': 'user', 'content': 'Can you explain how AI works?'}]
    })
    if r.status_code != 200:
        raise RuntimeError(r.json().get('error', 'Chat provider request failed'))
    chat_res = r.json()
    assert chat_res['provider'] == configured_provider
    assert chat_res['is_demo'] is (configured_provider == 'demo')
    if configured_provider == 'gemini':
        assert chat_res['response'].strip()
        print("[OK] [PASS] Nova Chat returned a non-demo Gemini response")
    else:
        print(f"[OK] [PASS] Nova Chat provider verified: {configured_provider}")

    # 8. Responsible AI
    r = requests.get(base + '/api/responsible-ai')
    assert r.status_code == 200
    topics = r.json()['topics']
    assert len(topics) >= 6
    print(f"[OK] [PASS] Responsible AI Centre loaded: {len(topics)} topics with dilemmas")

    print("\n" + "=" * 50)
    print("ALL 8 LIVE ENDPOINTS VERIFIED AND PASSING!")
    print("=" * 50)

if __name__ == '__main__':
    run_checks()
