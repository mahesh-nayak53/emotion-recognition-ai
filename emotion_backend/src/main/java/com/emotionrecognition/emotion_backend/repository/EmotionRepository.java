package com.emotionrecognition.emotion_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.emotionrecognition.emotion_backend.entity.EmotionRecord;

public interface EmotionRepository extends JpaRepository<EmotionRecord, Long> {

}