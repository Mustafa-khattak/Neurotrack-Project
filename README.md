**Overview**

NeuroTrack is a web-based AI application for early detection of student depression. mental health issues are prevalent yet under-diagnosed, often leading to academic underperformance and personal distress.
NeuroTrack addresses this gap with a private, AI-powered 17-question mental health check-in that maps a student's responses to three clinically-inspired clusters Anxiety, Emotional State, and Behaviour and delivers an instant, personalised risk assessment. The platform is fully anonymous, accessible via any browser, and designed with the specific cultural and institutional context of Pakistani university students in mind.
Problem: Academic pressure, social isolation, and limited mental health awareness combine to create an environment where symptoms go unrecognised for months or years before intervention. NeuroTrack breaks this cycle with a low-barrier, stigma-free screening tool a 5-minute private check-in with instant AI-generated feedback and curated resources, with no appointment or identity disclosure required.

**Objectives:**

Provide a free, anonymous, AI-powered depression screening tool for university students.
Map student responses to three evidence-based symptom clusters: Anxiety, Emotional, and Behavioural.
Generate instant risk profiles (Low / Borderline / High) with personalised next steps.
Connect at-risk students with local and international helplines, apps, and counselling services.
Encourage early help-seeking behaviour and reduce the stigma around student mental health.

**Methodology & Tech Stack**

**Literature Review** — Study of depression screening instruments (PHQ-9, GAD-7) and student mental health surveys in South Asia.
**Requirement Gathering** — Interviews with students and counsellors to identify key symptom categories and preferred interaction modes.
**AI Model Design** — A Linear Regression model trained on labelled student response datasets, mapping 17 binary answers across three clusters.
**UI/UX Design & Prototyping** — Figma wireframes validated with student focus groups; iterative refinement of question flow.
**Development & Testing** — React-based SPA with Jest unit tests; cross-browser and accessibility testing.
**Deployment & Evaluation** — Pilot with 120 students; satisfaction surveys and model accuracy benchmarking.


**Tech stack:** React (frontend) · Python + Flask/FastAPI (backend) · scikit-learn Linear Regression model + Pandas (ML) · Git & GitHub (version control)


Key metrics: 85% AI accuracy · 17 questions · ~5 minute average completion time

