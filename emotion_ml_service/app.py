from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Loading model...")
model = load_model("model.h5")
print("Model loaded successfully!")

class_labels = [
    "angry",
    "disgust",
    "fear",
    "happy",
    "neutral",
    "sad",
    "surprise"
]

@app.get("/")
def home():
    return {
        "message": "Emotion Detection API Running",
        "model_status": "Loaded"
    }

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()

    image = Image.open(io.BytesIO(contents))
    image = image.convert("RGB")
    image = image.resize((48, 48))

    image = np.array(image)
    image = image / 255.0
    image = np.expand_dims(image, axis=0)

    prediction = model.predict(image)

    predicted_index = np.argmax(prediction)

    return {
        "emotion": class_labels[predicted_index],
        "confidence": round(float(np.max(prediction)) * 100, 2)
    }