# System Architecture

## Overview
Lenny Growth Assistant is composed of two primary modules:
1. **Frontend (Next.js)**: Handles the UI, state, and API interactions.
2. **Backend (FastAPI)**: Manages chat state (SQLite), RAG logic (ChromaDB), and LLM generation (Ollama).

## Backend Application Flow
1. **User asks a question** `/chat/message` endpoint is triggered.
2. **Context Retrieval**: The query is converted into an embedding using `all-MiniLM-L6-v2`. ChromaDB is queried to return the Top 5 most semantically similar transcript chunks.
3. **Prompt Construction**:
   - If the user prepends `Ship30:`, the `SHIP30_PROMPT_TEMPLATE` is used.
   - Otherwise, the standard `RAG_PROMPT_TEMPLATE` is used.
   - The retrieved transcript chunks are injected into `{context}`.
4. **Generation**: The backend sends the prompt via HTTP POST to the local Ollama service (`http://localhost:11434/api/generate`) running `qwen2.5:3b`.
5. **Database Storage**: Both the user message and the generated assistant message are saved to SQLite.

## RAG Pipeline (Ingestion)
File: `backend/app/utils/ingest.py`
1. Iterates over all `.txt` files in `transcripts/lennys-podcast-transcripts`.
2. Splits them using `RecursiveCharacterTextSplitter` (800 chars size, 100 overlap).
3. Generates embeddings using `sentence-transformers`.
4. Persists chunks, metadata, and embeddings into the local `ChromaDB` directory.

## Database Schema (SQLite)
- `ChatSession`:
  - `id`: UUID (String)
  - `title`: String
  - `created_at`: DateTime
- `Message`:
  - `id`: UUID (String)
  - `session_id`: UUID (String, foreign key association)
  - `role`: String ('user' or 'assistant')
  - `content`: String
  - `created_at`: DateTime
