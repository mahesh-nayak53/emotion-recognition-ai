package com.emotionrecognition.emotion_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class EmotionBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmotionBackendApplication.class, args);
    }

}