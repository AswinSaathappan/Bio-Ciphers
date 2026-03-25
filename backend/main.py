# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from utils import predict_species

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # during dev
    allow_methods=["*"],
    allow_headers=["*"],
)

class DNARequest(BaseModel):
    sequence: str


@app.post("/predict")
def predict(req: DNARequest):
    return predict_species(req.sequence)
