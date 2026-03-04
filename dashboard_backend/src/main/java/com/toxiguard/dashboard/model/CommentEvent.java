package com.toxiguard.dashboard.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Document(collection = "comments")
@Data
public class CommentEvent{
    @Id
    private String id;
    String text ;
    @Field("cleaned_text")
    String cleanedText;
    @Field("is_toxic")
    boolean isToxic;
    List<String> categories;
    @Field("probability_scores")
    Map<String, Double> probabilityScores;
    String platform;
    @Field("extension_id")
    String extensionId;
    @Field("blur_enabled")
    boolean blurEnabled;
    @Field("created_at")
    LocalDateTime createdAt;
}
