package com.emotionrecognition.emotion_backend.dto;
public class EmotionStatsResponse {

    private long totalPredictions;
    private double averageConfidence;
    private String mostCommonEmotion;

    public long getTotalPredictions() {
        return totalPredictions;
    }

    public void setTotalPredictions(long totalPredictions) {
        this.totalPredictions = totalPredictions;
    }

    public double getAverageConfidence() {
        return averageConfidence;
    }

    public void setAverageConfidence(double averageConfidence) {
        this.averageConfidence = averageConfidence;
    }

    public String getMostCommonEmotion() {
        return mostCommonEmotion;
    }

    public void setMostCommonEmotion(String mostCommonEmotion) {
        this.mostCommonEmotion = mostCommonEmotion;
    }
}