package com.emotionrecognition.emotion_backend.service;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

import com.emotionrecognition.emotion_backend.dto.EmotionResponse;
import com.emotionrecognition.emotion_backend.entity.EmotionRecord;
import com.emotionrecognition.emotion_backend.repository.EmotionRepository;
import java.util.Map;
import java.util.stream.Collectors;

import com.emotionrecognition.emotion_backend.dto.EmotionStatsResponse;
@Service
public class EmotionService {

    @Autowired
    private EmotionRepository emotionRepository;

    @Autowired
    private RestTemplate restTemplate;
    
    public EmotionRecord saveEmotion(EmotionRecord emotionRecord) {
        return emotionRepository.save(emotionRecord);
    }

    public EmotionResponse predictEmotion(MultipartFile file) throws Exception {

        ByteArrayResource resource = new ByteArrayResource(file.getBytes()) {
            @Override
            public String getFilename() {
                return file.getOriginalFilename();
            }
        };

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", resource);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        HttpEntity<MultiValueMap<String, Object>> requestEntity =
                new HttpEntity<>(body, headers);

        ResponseEntity<EmotionResponse> response =
                restTemplate.postForEntity(
                        "http://127.0.0.1:8000/predict",
                        requestEntity,
                        EmotionResponse.class);

        EmotionResponse result = response.getBody();

        EmotionRecord record = new EmotionRecord();
        record.setEmotion(result.getEmotion());
        record.setConfidence(result.getConfidence());
        record.setImageName(file.getOriginalFilename());

        emotionRepository.save(record);

        return result;
    }
    
    public List<EmotionRecord> getAllEmotions() {
        return emotionRepository.findAll();
    }
    
    
    public EmotionStatsResponse getStats() {

        List<EmotionRecord> records = emotionRepository.findAll();

        EmotionStatsResponse stats = new EmotionStatsResponse();

        stats.setTotalPredictions(records.size());

        double avgConfidence = records.stream()
                .mapToDouble(EmotionRecord::getConfidence)
                .average()
                .orElse(0);

        stats.setAverageConfidence(
                Math.round(avgConfidence * 100.0) / 100.0);

        Map<String, Long> emotionCount =
                records.stream()
                        .collect(Collectors.groupingBy(
                                EmotionRecord::getEmotion,
                                Collectors.counting()));

        String mostCommon = emotionCount.entrySet()
                .stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");

        stats.setMostCommonEmotion(mostCommon);

        return stats;
    }
   
}