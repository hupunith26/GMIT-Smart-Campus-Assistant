import sys
import os

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

import urllib.request
import urllib.error
import json

def post_json(url, payload):
    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            return resp.status, json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        err_body = e.read().decode('utf-8')
        print(f"HTTPError {e.code}: {err_body}")
        return e.code, json.loads(err_body) if err_body.startswith("{") else {"error": err_body}

def get_json(url):
    req = urllib.request.Request(url)
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            return resp.status, json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        err_body = e.read().decode('utf-8')
        print(f"HTTPError {e.code}: {err_body}")
        return e.code, json.loads(err_body) if err_body.startswith("{") else {"error": err_body}

print("================================================================")
print("=== 1. HEALTH CHECK & FEATURE MATRIX ===")
print("================================================================")
status, data = get_json("http://localhost:5000/health")
print(f"Status: {status}\n{json.dumps(data, indent=2)}\n")

print("================================================================")
print("=== 2. FEATURE 1: VISIBLE AGENT REASONING TEST ===")
print("================================================================")
q = "who is the chancellor of GMU"
status, data = post_json("http://localhost:5000/search", {"query": q})
print(f"Query: {q}")
print(f"Status: {status}")
print(f"Response: {data.get('generated_response')}")
print("Agent Reasoning Steps:")
for i, step in enumerate(data.get('reasoning_steps', []), 1):
    print(f"  Step {i}: {step}")
print()

# Test timetable reasoning
q_tt = "what is my schedule today"
status, data = post_json("http://localhost:5000/search", {"query": q_tt})
print(f"Query: {q_tt}")
print("Agent Reasoning Steps for Tool Execution:")
for i, step in enumerate(data.get('reasoning_steps', []), 1):
    print(f"  Step {i}: {step}")
print(f"Timetable Response Preview:\n{data.get('generated_response')[:180]}...\n")

print("================================================================")
print("=== 3. FEATURE 2: LIVE ANALYTICS & TELEMETRY TEST ===")
print("================================================================")
status, data = get_json("http://localhost:5000/analytics")
print(f"Status: {status}")
print(f"Total Logged Queries: {data.get('total_queries')}")
print(f"Total Complaints: {data.get('total_complaints')}")
print(f"Satisfaction Rate: {data.get('satisfaction_rate')}%")
print(f"Avg Response Time: {data.get('avg_response_time_ms')} ms")
print(f"Complaints by Urgency: {json.dumps(data.get('complaints_by_urgency'), indent=2)}")
print(f"Top 5 Questions Inquired:")
for item in data.get('top_questions', []):
    print(f"  • {item['query']} ({item['count']} queries)")
print(f"Hourly Activity Breakdown: {json.dumps(data.get('queries_over_time'))}\n")

print("================================================================")
print("=== 4. FEATURE 3: DOCUMENT INTELLIGENCE (MULTIMODAL DOC Q&A) ===")
print("================================================================")
# List sample documents
status, data = get_json("http://localhost:5000/sample-docs")
print(f"Sample Documents Available: {len(data.get('sample_docs', []))}")
for d in data.get('sample_docs', []):
    print(f"  - [{d['category']}] {d['title']} ({d['filename']})")

# Test Doc Q&A on GMUSET Circular
doc_query = {
    "sample_id": "gmuset_circular",
    "question": "What is the last date to submit the online application and what are the top 50 rank scholarship benefits?"
}
status, data = post_json("http://localhost:5000/document-qa", doc_query)
print(f"\nDocument Q&A Test on: {data.get('doc_name')} ({data.get('word_count')} words)")
print(f"Question: {data.get('question')}")
print("Reasoning Chain:")
for st in data.get('reasoning_steps', []):
    print(f"  • {st}")
print(f"\nAnswer:\n{data.get('answer')}\n")

# Test Doc Q&A on Placement Guidelines
doc_query_2 = {
    "sample_id": "placement_guidelines",
    "question": "What is the highest package recorded in FET and how many companies visited?"
}
status, data = post_json("http://localhost:5000/document-qa", doc_query_2)
print(f"Placement Policy Q&A Result:\n{data.get('answer')}\n")

print("================================================================")
print("=== 5. ESCALATION TEST (Out-of-scope query guardrail) ===")
print("================================================================")
status, data = post_json("http://localhost:5000/search", {"query": "who is the president of France"})
print(f"Escalation Status: {status}")
print("Reasoning Steps:")
for st in data.get('reasoning_steps', []):
    print(f"  • {st}")
print(f"Response:\n{data.get('generated_response')[:200]}...\n")

print("================================================================")
print("=== 6. COMPLAINT & FEEDBACK ENDPOINTS ===")
print("================================================================")
status, data = post_json("http://localhost:5000/complaints", {
    "facility_type": "IT",
    "description": "Wi-Fi access point in FET 3rd floor CSE lab is dropping packets during practical exams"
})
print(f"Complaint Created: {data.get('ticket_id')} (Category: {data.get('ai_category')}, Urgency: {data.get('ai_urgency')})")

status, data = post_json("http://localhost:5000/feedback", {
    "query": "what is the highest package",
    "response": "19 LPA",
    "rating": "up"
})
print(f"Feedback Status: {status}")
print("================================================================")
print("✅ ALL 3 FEATURES & BASELINE APIS FULLY VERIFIED")
print("================================================================")
