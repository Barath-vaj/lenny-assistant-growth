from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.chat import ChatSession, Message
from app.schemas.chat import ChatSessionCreate, ChatSessionResponse, MessageCreate, MessageResponse
from app.rag.chroma_store import search_transcripts
from app.prompts.templates import SHIP30_PROMPT_TEMPLATE, RAG_PROMPT_TEMPLATE
from app.services.ollama import generate_response
from typing import List

router = APIRouter()

@router.post("/chat/new", response_model=ChatSessionResponse)
def create_new_chat(session_data: ChatSessionCreate, db: Session = Depends(get_db)):
    db_session = ChatSession(title=session_data.title)
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session

@router.post("/chat/message", response_model=MessageResponse)
def send_message(message_data: MessageCreate, db: Session = Depends(get_db)):
    # Verify session exists
    db_session = db.query(ChatSession).filter(ChatSession.id == message_data.session_id).first()
    if not db_session:
        raise HTTPException(status_code=404, detail="Chat session not found")

    # Save user message
    user_message = Message(
        session_id=message_data.session_id,
        role="user",
        content=message_data.content
    )
    db.add(user_message)
    db.commit()

    # RAG Pipeline
    is_ship30 = message_data.content.strip().startswith("Ship30:")
    query = message_data.content.replace("Ship30:", "").strip() if is_ship30 else message_data.content

    # Retrieve context
    retrieved_chunks = search_transcripts(query)
    context = "\n\n".join(retrieved_chunks)

    # Build Prompt
    if is_ship30:
        prompt = SHIP30_PROMPT_TEMPLATE.format(context=context, question=query)
    else:
        prompt = RAG_PROMPT_TEMPLATE.format(context=context, question=query)

    # Generate Response
    ollama_response = generate_response(prompt)
    if not ollama_response:
        ollama_response = "Error: Could not generate response from Ollama."

    # Save assistant message
    assistant_message = Message(
        session_id=message_data.session_id,
        role="assistant",
        content=ollama_response
    )
    db.add(assistant_message)
    db.commit()
    db.refresh(assistant_message)

    return assistant_message

@router.get("/chat/history/{session_id}", response_model=List[MessageResponse])
def get_chat_history(session_id: str, db: Session = Depends(get_db)):
    messages = db.query(Message).filter(Message.session_id == session_id).order_by(Message.created_at).all()
    return messages

@router.get("/chat/sessions", response_model=List[ChatSessionResponse])
def get_chat_sessions(db: Session = Depends(get_db)):
    sessions = db.query(ChatSession).order_by(ChatSession.created_at.desc()).all()
    return sessions

@router.delete("/chat/{session_id}")
def delete_chat_session(session_id: str, db: Session = Depends(get_db)):
    db_session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    if not db_session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    
    # Delete associated messages
    db.query(Message).filter(Message.session_id == session_id).delete()
    db.delete(db_session)
    db.commit()
    return {"message": "Chat session deleted"}
