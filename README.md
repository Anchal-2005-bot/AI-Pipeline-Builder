# AI Pipeline Builder

A node-based visual pipeline builder that allows users to create, connect, and validate AI workflows using an interactive UI.

Built with **React + React Flow** on the frontend and **FastAPI** on the backend.

---

## 🚀 Features

- Drag-and-drop node-based editor
- Reusable and extensible node abstraction
- Dynamic Text Nodes with variable handles (`{{variable}}`)
- Auto-resizing text nodes for better UX
- Backend integration to analyze pipelines
- Validates whether a pipeline is a **Directed Acyclic Graph (DAG)**
- Displays pipeline statistics (nodes, edges, DAG status)

---

## 🧱 Tech Stack

### Frontend
- React
- React Flow
- JavaScript
- CSS

### Backend
- Python
- FastAPI

---

## 📁 Project Structure
AI-Pipeline-Builder
├── frontend
│ ├── public
│ └── src
│ ├── nodes # Node abstractions
│ ├── App.js
│ ├── submit.js
│ └── index.js
├── backend
│ └── main.py
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Backend
```bash
cd backend
uvicorn main:app --reload

Backend runs on: http://localhost:8000

2️⃣ Frontend
cd frontend
npm install
npm start

Frontend runs on: http://localhost:3000

🧠 How It Works

Users create nodes and connect them visually.

On clicking Submit, the frontend sends nodes and edges to the backend.

The backend:

Counts nodes and edges

Checks if the pipeline forms a DAG

Results are displayed to the user in a clear alert.

✨ Design Highlights

Abstracted BaseNode component to reduce duplication

Easy to add new node types with minimal code

Clean, modular frontend architecture

Simple and readable backend logic

📌 Future Improvements

Save/load pipelines

Node configuration panels

Improved DAG validation visualization

Authentication & user workspaces

👩‍💻 Author

Anchal Kumari
GitHub: Anchal-2005-bot
