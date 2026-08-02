# Lenny Growth Assistant

A full-stack AI-powered conversational web application that uses Lenny's Podcast transcripts as its primary knowledge source. 

## Prerequisites

1. **Python 3.9+**
2. **Node.js 18+**
3. **Ollama**: You must have Ollama installed and running locally on port `11434`.
4. **Ollama Models**: Run `ollama pull qwen2.5:3b` to download the required LLM model.

## Setup Instructions

### 1. Backend Setup
Navigate to the backend directory:
```bash
cd backend
```
```bash
pip install -r requirements.txt
```
Clone the transcripts into the `transcripts` directory (at the root of the project):
```bash
cd ..
mkdir transcripts
cd transcripts
git clone https://github.com/ChatPRD/lennys-podcast-transcripts
cd ../backend
```
Run the ingestion script to process transcripts and populate ChromaDB:
```bash
python -m app.utils.ingest
```
Start the FastAPI server:
```bash
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```
Install dependencies:
```bash
npm install
```
Start the Next.js development server:
```bash
npm run dev
```
Access the application at `http://localhost:3000`.

## Features
- **Conversational Interface**: Modern UI inspired by standard AI chat clients.
- **RAG Implementation**: Answers are grounded purely in Lenny's podcast transcripts.
- **Ship30 Mode**: Type `Ship30:` before your prompt to generate formatted, long-form essays with actionable takeaways.
- **Artifact Rendering**: Seamless inline rendering of HTML (in iframes) and markdown. 

## Architecture & Design
Refer to `architecture.md`, `design.md`, and `PRD.md` for in-depth details on how the system was constructed.
