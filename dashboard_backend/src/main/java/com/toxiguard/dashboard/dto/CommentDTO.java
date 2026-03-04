package com.toxiguard.dashboard.dto;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
public class CommentDTO {
        String id;
        String text ;
        List<String> categories;
        Map<String, Double> probabilityScores;
        String platform;
        LocalDateTime createdAt;
        Double toxicPercentage;
}
