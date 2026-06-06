package com.emotionrecognition.emotion_backend.controller;

//package com.example.emotion_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/")
    public String home() {
        return "Emotion Backend Running";
    }
}