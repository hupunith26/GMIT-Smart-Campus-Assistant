# 🎓 GMU Genie — AI-Powered Smart Campus Assistant for GM University, Davanagere

> **An intelligent, explainable, and multi-tool campus companion for GM University (GMU), Davanagere, Karnataka — featuring Visible AI Agent Reasoning, Multimodal Document Intelligence, Real-time Campus Analytics, RAG Knowledge Retrieval, and Facility Triage.**

---

## 📌 Problem Statement

Navigating university administrative directories, course timetables, exam circulars, hostel grievances, and campus services is often fragmented across multiple disconnected portals and physical noticeboards. **GMU Genie** solves this by providing a unified, conversational, and transparent AI assistant that grounds every query in verified institutional data with explainable agent decision chains, instant circular analysis, and automated facility dispatch.

---

## 🏛️ About GM University (GMU)

- **Establishment**: Unitary Private State University established on **21 August 2023** by the Srishyla Educational Trust (Bheemasamudra) pursuant to the **G.M. University Act 2023** (*Government Order ED/236/URC/2023*).
- **Legacy & Campus**: Built on a **23+ years educational legacy** spanning a **58-acre campus** on PB Road (adjoining DC Office), Davanagere, Karnataka.
- **Engineering School**: **GM Institute of Technology (GMIT, est. 2001)** operates as the **Faculty of Engineering & Technology (FET)** within GM University.
- **Academic Scope**: 16 degrees across 48 courses (FET, FCIT, FBAS, FCM, Pharmacy, and Research).

---

## 📐 System Architecture

```mermaid
graph TD
    User([👨‍🎓 Student / Faculty / Visitor]) -->|Web Browser / Mobile| UI[🖥️ Next.js 14 + React + Tailwind UI]

    subgraph Frontend Layer
        UI --> CW[💬 Chat Widget with Visible Reasoning]
        UI --> AD[📊 Live Analytics Dashboard]
        UI --> DQ[📄 Multimodal Document Q&A]
        UI --> TT[📅 Interactive Timetable Grid]
        UI --> CF[🚨 Issue Reporting & Admin Table]
        UI --> CT[🗺️ 58-Acre Campus Tour Map]
    end

    UI -->|REST JSON / Multipart| Flask[⚡ Flask API Server :5000]

    subgraph Backend Intelligence Layer
        Flask --> Router{🔀 Query Intent Router}
        Router -->|Schedule Query| ToolTT[⏰ Timetable Engine]
        Router -->|Fast Semantic Cache| FastMatch[⚡ Knowledge Cache]
        Router -->|Campus Knowledge Query| FAISS[🔍 FAISS Vector Store]
        Router -->|Out-of-Scope Query| Escalation[⚠️ Escalation Protocol]
        Router -->|Notice / Circular Upload| DocQA[📄 Document QA Engine]
        Router -->|Facility Complaint| AIClassifier[🚨 Urgency Triage AI]

        FAISS --> EmbedModel[SentenceTransformers: all-MiniLM-L6-v2]
        FAISS --> Gemini[🧠 Google Gemini 1.5 Flash LLM]
        DocQA --> Gemini
    end

    subgraph Data & Persistence Layer
        ToolTT --> SQLite[(🗄️ SQLite: queries.db)]
        AIClassifier --> SQLite
        Flask --> SQLite
        SQLite --> TableQ[user_queries + latency_ms]
        SQLite --> TableC[complaints + GMU-10xx]
        SQLite --> TableF[feedback + ratings]
        SQLite --> TableT[timetable]
    end

    Flask -->|Generated Answer + Reasoning Steps| UI
```

---

## ⚙️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 14 (Pages Router) + React 18** | High-performance responsive web application |
| **Styling & Design** | **Tailwind CSS + Glassmorphism** | 2026 dark design system with Space Grotesk typography |
| **3D Motion** | **Vanilla JS 3D Tilt Component** | Zero-dependency physics-based hover depth |
| **Icons & Media** | **Lucide React** | Consistent iconography across dashboards |
| **Backend Framework** | **Python Flask + Flask-CORS** | Lightweight RESTful microservice API |
| **Vector Search / RAG** | **FAISS (`IndexFlatL2`)** | Sub-millisecond dense vector similarity retrieval |
| **Embedding Model** | **`sentence-transformers/all-MiniLM-L6-v2`** | 384-dimensional dense semantic embeddings |
| **Language Model** | **Google Gemini 1.5 Flash API** | Grounded response generation & multimodal doc analysis |
| **Document Processing** | **PyPDF + Python Multipart** | PDF extraction & circular parsing |
| **Database** | **SQLite3 (`queries.db`)** | Local persistence for queries, tickets, and telemetry |

---

## ✨ Features

### ✅ Fully Functional (Production-Ready)

1. **🧠 Visible AI Agent Reasoning (Explainable AI)**:
   - Real-time animated thought ticker reveals how the agent processes queries (`🔍 Tokenizing` → `📊 Vector search` → `🧠 Grounding` → `✍️ Synthesis`).
   - Collapsible *Agent Thought Process* badge on every bot response.

2. **📄 Multimodal Document Intelligence & Circular Q&A**:
   - Upload any GMU notice, circular, or fee structure (PDF, image, text) for instant grounded answers.
   - Built-in 1-click official sample circulars (*GMUSET 2026 Circular* and *FET Placement Policy*) for live demonstration.

3. **📊 Real-Time Analytics & Telemetry Dashboard**:
   - Live query volume bar charts, urgency priority meters, and top inquired campus topics.
   - Real measured query latency tracking and satisfaction logging auto-refreshing every 15 seconds.

4. **💬 GMU Genie Campus Conversational Assistant**:
   - Deep RAG search over 45+ verified institutional facts (leadership, admissions, degrees, transport, library, hostels).
   - Time-of-day dynamic greetings and quick-reply suggestion chips.

5. **📅 Interactive Timetable & Period Tracker**:
   - ISE 6th Semester class timetable with real-time `NOW` period detection and lab badges.
   - Natural language schedule tool routing (*"what is my schedule today"*).

6. **🚨 AI Facility Issue Reporting & Admin Resolution**:
   - AI-assisted priority classification (High, Medium, Low) and facility categorisation.
   - Sequential ticket generation (`GMU-10xx`) and live administrative management table.

7. **🗺️ 58-Acre Campus Tour Blueprint Map**:
   - Interactive 10x10 coordinate blueprint map of GM University facilities on PB Road.

8. **🛡️ Strict Escalation Guardrail**:
   - Zero hallucination policy: non-GMU or ambiguous queries gracefully route to the official GMU administrative directory.

9. **👍 Feedback Loop & Telemetry**:
   - Direct thumbs-up/thumbs-down capture logged directly to SQLite.

---

### 🔮 Product Roadmap (UI Preview Shells)

*The following modules demonstrate the long-term vision for the GMU Smart Campus Ecosystem and are clearly badged as preview mockups in the current build:*

- **Student Dashboard**: Personalized attendance stats, CGPA tracker, and assignment deadlines.
- **Smart Notice Board**: AI-categorized campus announcement feed.
- **Event Management**: Tech fest registrations (*Innovision 2026*) and workshop bookings.
- **Library OPAC Assistant**: Live book availability search and shelf locator.
- **Career Assistant**: Skill gap analysis and placement readiness score.
- **Hostel Assistant**: Dedicated residential room maintenance requests.
- **Transport GPS Tracker**: Real-time bus location tracking across 16 routes.

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.10+**
- **Node.js 18+** and **npm**
- *(Optional)* Google Gemini API Key (falls back automatically to local RAG when omitted)

---

### 1. Backend Setup

```bash
# Navigate to Backend folder
cd Backend

# Install Python dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and paste your GEMINI_API_KEY (optional)

# Run Flask server
python main.py
```
*Backend runs on `http://localhost:5000` (SQLite DB and FAISS index initialize automatically on startup).*

---

### 2. Frontend Setup

```bash
# Navigate to Frontend folder
cd Frontend

# Install Node dependencies
npm install

# Start Next.js development server
npm run dev
```
*Frontend runs on `http://localhost:3000`.*

---

## 📸 Screenshots

<!-- Add your UI screenshots in this section -->
| Feature | Preview Marker |
| :--- | :--- |
| **Landing & Hero Screen** | *[Screenshot: Hero Section with Space Grotesk headline & stats ribbon]* |
| **Agent Reasoning Chat** | *[Screenshot: Chat window showing animated agent thought steps]* |
| **Document Intelligence** | *[Screenshot: Doc Q&A tab with GMUSET circular analysis]* |
| **Analytics Dashboard** | *[Screenshot: Real-time query graphs and urgency meters]* |
| **Class Timetable** | *[Screenshot: ISE 6th Sem schedule with active period highlight]* |

---

## ⚠️ Known Limitations

1. **Timetable Scope**: Current timetable dataset contains sample verified ISE 6th Semester schedule data; future releases will integrate live SIS API synchronization.
2. **Document Q&A Lifecycle**: Document analysis is stateless per session — uploaded files are processed in memory and not stored permanently for privacy.
3. **ERP Authentication**: Student attendance lookup securely opens the official external GMU ERP Portal gateway (`http://erp.gmit.info/axis/`) rather than storing student credentials locally.

---

## 👥 Team & Submission Info

- **Project Name**: GMU Genie — Smart Campus Assistant
- **Institution**: GM University (GMU), Davanagere, Karnataka
- **Team Name**: *[Insert Your Team Name]*
- **Team Members**: *[Insert Member Names & Roles]*
- **Hackathon / Competition**: *[Insert Event Name 2026]*

---

## 📄 License
This project is developed for academic and competition demonstration under the **MIT License**.
