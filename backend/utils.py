# backend/utils.py
import joblib
import numpy as np
from scipy.sparse import hstack, csr_matrix

# Load artifacts once
vectorizer = joblib.load("models/vectorizer.joblib")
model = joblib.load("models/svm_model.joblib")

print("Model loaded:", type(model))
print("Vectorizer loaded:", type(vectorizer))
print("Model expects features:", model.n_features_in_)

K = 3  # must match training k-mer size


def clean_sequence(seq: str) -> str:
    return "".join([c for c in seq.upper() if c in {"A", "T", "C", "G"}])


def seq_to_kmers(seq: str, k: int = K) -> str:
    if len(seq) < k:
        return seq
    return " ".join(seq[i:i+k] for i in range(len(seq) - k + 1))


def gc_content(seq: str) -> float:
    if len(seq) == 0:
        return 0.0
    return (seq.count("G") + seq.count("C")) / len(seq)


def predict_species(sequence: str):
    seq = clean_sequence(sequence)

    kmers = seq_to_kmers(seq)
    X_tfidf = vectorizer.transform([kmers])

    gc = gc_content(seq)
    length = len(seq)

    meta = csr_matrix([[gc]])
    X = hstack([X_tfidf, meta], format="csr")

    pred = model.predict(X)[0]
    proba = model.predict_proba(X)[0]

    probs = dict(zip(model.classes_, proba))

    return {
        "species": pred,
        "confidence": float(probs[pred]),
        "probabilities": probs
    }
