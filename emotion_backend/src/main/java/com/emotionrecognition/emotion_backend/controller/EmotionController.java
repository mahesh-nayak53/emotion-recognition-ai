package com.emotionrecognition.emotion_backend.controller;

import java.util.List;
import com.emotionrecognition.emotion_backend.dto.EmotionStatsResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.bind.annotation.*;

import com.emotionrecognition.emotion_backend.dto.EmotionRequest;
import com.emotionrecognition.emotion_backend.dto.EmotionResponse;
import com.emotionrecognition.emotion_backend.entity.EmotionRecord;
import com.emotionrecognition.emotion_backend.service.EmotionService;

@RestController
@RequestMapping("/api/emotions")
public class EmotionController {

    @Autowired
    private EmotionService emotionService;

    @PostMapping
    public EmotionRecord saveEmotion(@RequestBody EmotionRequest request) {

        EmotionRecord emotionRecord = new EmotionRecord();

        emotionRecord.setEmotion(request.getEmotion());
        emotionRecord.setConfidence(request.getConfidence());
        emotionRecord.setImageName(request.getImageName());

        return emotionService.saveEmotion(emotionRecord);
    }
    
    @PostMapping("/upload")
    public String uploadImage(@RequestParam("file") MultipartFile file) {
        System.out.println("File Name: " + file.getOriginalFilename());
        System.out.println("Size: " + file.getSize());

        return file.getOriginalFilename();
    }
    
    @PostMapping("/predict")
    public EmotionResponse predictEmotion(
            @RequestParam("file") MultipartFile file) throws Exception {

        return emotionService.predictEmotion(file);
    }
    
    @GetMapping
    public List<EmotionRecord> getAllEmotions() {
        return emotionService.getAllEmotions();
    }
    
    @GetMapping("/stats")
    public EmotionStatsResponse getStats() {
        return emotionService.getStats();
    }
}