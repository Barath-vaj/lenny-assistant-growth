import chromadb
from sentence_transformers import SentenceTransformer
import os

# Initialize Chroma client
CHROMA_PERSIST_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "chroma_db")
chroma_client = chromadb.PersistentClient(path=CHROMA_PERSIST_DIR)

collection_name = "lenny_transcripts"

# Initialize Embedding Model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

def get_collection():
    return chroma_client.get_or_create_collection(name=collection_name)

def search_transcripts(query: str, n_results: int = 5):
    collection = get_collection()
    
    # Generate embedding for the query
    query_embedding = embedding_model.encode([query]).tolist()
    
    # Perform semantic search
    results = collection.query(
        query_embeddings=query_embedding,
        n_results=n_results
    )
    
    if not results or not results['documents'] or not results['documents'][0]:
        return []
    
    return results['documents'][0]
