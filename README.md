# AuraLens 🔍
### An AI-Powered Multi-Tool Intelligence Platform

**Course:** Artificial Intelligence (VUIP111)  
**Institution:** Christ (Deemed to be University)  
**Live Demo:** https://studio--studio-2652744399-3e71b.us-central1.hosted.app/

---

## 👥 Team Members
| Name | Role |
|------|------|
| Kartikkeya Sharma | Project Lead & AI Developer |
| Soumyaditya Dutta | Presentation |
| Sharon Thapa | Documentation |
| Aman Chauhan | Backend Integration |
| Kartik Kumar | Testing |

---

## 📌 Problem Statement
Users struggle to identify the right AI tool for their specific task among hundreds of available options. AuraLens solves this by recommending the most suitable AI tool based on natural language input.

---

## 🚀 Features
1. **AI Tool Recommender** – Recommends best AI tool for your task
2. **Prompt Enhancer** – Rewrites vague prompts professionally
3. **Response Quality Checker** – Detects bias and errors in AI responses
4. **Image Analyzer** – Analyzes images with mood-based song suggestions

---

## 🗂️ Project Structure
```
auralens/
├── src/                          # Next.js Frontend
│   ├── ai/flows/                 # Gemini AI flows (backend logic)
│   ├── app/                      # Pages and server actions
│   ├── components/               # UI components
│   ├── hooks/                    # Custom React hooks
│   └── lib/                      # Utilities
├── backend/                      # Python Flask ML Backend
│   ├── app.py                    # Flask REST API
│   ├── train_model.py            # ML model training
│   └── model/                    # Trained model files
├── dataset/
│   └── ai_tools_dataset.csv      # 100+ curated AI tool entries
├── AuraLens_EDA.ipynb            # Exploratory Data Analysis
└── README.md
```

---

## 🤖 ML Model
- **Algorithm:** TF-IDF + Logistic Regression
- **Test Accuracy:** 90%
- **Dataset:** 100 user queries across 24 task types

---

## 🌐 Tech Stack
- **Frontend:** Next.js 15, React, Tailwind CSS, shadcn/ui
- **AI Framework:** Google Genkit + Gemini 2.0 Flash
- **ML Backend:** Python, Flask, scikit-learn
- **Deployment:** Firebase App Hosting

---

## 🔧 Run Locally

### Frontend
```bash
npm install
npm run dev
```

### ML Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```
