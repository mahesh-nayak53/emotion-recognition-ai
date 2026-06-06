# A Hybrid Deep Learning Framework for Multimodal Emotion Recognition Using EEG Signals and Facial Expressions

## Overview

This project presents a multimodal emotion recognition framework that combines EEG signal analysis and facial expression recognition to enhance emotion classification accuracy. The system integrates deep learning techniques for EEG-based emotion detection and comparative facial emotion recognition models within a real-time full-stack web application.

## Features

- EEG-based emotion recognition using RFFT feature extraction and LSTM networks
- Facial emotion recognition using Machine Learning and Deep Learning models
- Real-time emotion prediction platform
- Prediction history management
- Confidence score visualization
- Full-stack architecture using React.js, Spring Boot, FastAPI, and MySQL

---

## System Architecture

Frontend (React.js)

↓

Backend API (Spring Boot)

↓

ML Service (FastAPI)

↓

TensorFlow / Keras Models

↓

MySQL Database

---

## Tech Stack

### Frontend

- React.js
- Tailwind CSS
- Axios

### Backend

- Spring Boot
- Spring Data JPA
- REST APIs

### Machine Learning

- Python
- TensorFlow
- Keras
- OpenCV
- LSTM
- RFFT Feature Extraction

### Database

- MySQL

---

## Project Modules

### EEG Emotion Recognition

EEG signals are transformed into frequency-domain features using Real Fast Fourier Transform (RFFT) and classified using LSTM-based deep learning models for emotion prediction.

### Facial Emotion Recognition

A comparative study was conducted on Machine Learning and Deep Learning approaches to evaluate facial emotion recognition performance and identify the most effective model.

### Real-Time Prediction Platform

The web application enables users to upload facial images and receive real-time emotion predictions along with confidence scores and prediction history tracking.

---

# Screenshots

## Facial Emotion Recognition

### Home Page

<img src="images/homepage.jpg" alt="Home Page" />

### Upload Image & Prediction Result

<img src="images/upload.jpg" alt="Prediction Result" />

### Prediction History

<img src="images/history.jpg" alt="History Page" />

---

## EEG-Based Emotion Recognition

### Training vs Validation Accuracy

<img src="images/eeg.jpg" alt="Training Accuracy" />

### Classification Report

<img src="images/eeg2.jpg" alt="Classification Report" />

---

## Future Enhancements

- Live webcam-based emotion detection
- Advanced emotion analytics dashboard
- Cloud deployment and scalability support
- Real-time EEG device integration
- Multimodal fusion of EEG and facial predictions
- Improved deep learning architectures for higher accuracy

## Author

Mahesh

GitHub:
https://github.com/mahesh-nayak53
