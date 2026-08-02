import os
import sys

# Ensure backend directory is in the path so app modules can be imported
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))

from app.rag.chroma_store import get_collection, embedding_model
from langchain_text_splitters import RecursiveCharacterTextSplitter
import uuid

TRANSCRIPTS_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "transcripts", "lennys-podcast-transcripts"))

def load_and_process_transcripts():
    collection = get_collection()
    
    # Check if transcripts exist
    if not os.path.exists(TRANSCRIPTS_DIR):
        print(f"Transcripts directory not found at {TRANSCRIPTS_DIR}")
        return

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=100,
        length_function=len,
        is_separator_regex=False,
    )

    print("Starting transcript ingestion...")
    
    files_to_process = []
    for root, _, files in os.walk(TRANSCRIPTS_DIR):
        for file in files:
            if file.endswith('.txt') or file.endswith('.md'):
                files_to_process.append(os.path.join(root, file))

    print(f"Found {len(files_to_process)} transcript files.")
    for file_path in files_to_process:
        file_name = os.path.basename(file_path)
        print(f"Processing {file_name}...")
        
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Clean content (basic cleaning)
            content = content.replace('\n', ' ').strip()
            
            # Split into chunks
            chunks = text_splitter.split_text(content)
            
            if not chunks:
                continue
                
            # Create embeddings and ids
            embeddings = embedding_model.encode(chunks).tolist()
            ids = [str(uuid.uuid4()) for _ in chunks]
            metadatas = [{"source": file_name, "chunk_index": i} for i in range(len(chunks))]
            
            # Store in ChromaDB
            collection.add(
                embeddings=embeddings,
                documents=chunks,
                metadatas=metadatas,
                ids=ids
            )
            print(f"Added {len(chunks)} chunks from {file_name}")
            
        except Exception as e:
            print(f"Error processing {file_name}: {e}")

    print("Ingestion complete.")

if __name__ == "__main__":
    load_and_process_transcripts()
