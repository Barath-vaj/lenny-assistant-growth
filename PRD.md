# Product Requirements Document (PRD)

## Title
Lenny Growth Assistant

## Objective
Build a full-stack AI-powered conversational web application that uses Lenny's Podcast transcripts as its primary knowledge source. The app functions similarly to ChatGPT, enabling users to interact with podcast content conversationally.

## Features
1. **Conversational Interface**: Modern chat interface with a sidebar for managing multiple independent chat sessions.
2. **Retrieval-Augmented Generation (RAG)**: Automatically answers questions using context retrieved from Lenny's podcast transcripts stored in a vector database.
3. **Session Management**: Users can create, delete, and resume previous chat sessions, with history stored locally.
4. **Ship30for30 Mode**: Typing `Ship30:` generates long-form, highly formatted, readable essays (1000-1250 words) based on the transcripts.
5. **Artifact Rendering**: Renders HTML (via iframes) and Markdown artifacts seamlessly within the chat UI.
6. **Local Execution**: Uses local LLMs via Ollama (`qwen2.5:3b`) and a local ChromaDB instance, ensuring 100% privacy and local-only execution without requiring Docker or cloud deployment.

## Non-Functional Requirements
- **Simplicity**: Simple, modular architecture favoring readability and maintainability.
- **Dependencies**: Minimal dependencies.
- **Tech Stack**: Next.js (TypeScript, Tailwind, shadcn/ui) for Frontend, FastAPI (Python, SQLite, SQLAlchemy, ChromaDB) for Backend.
