package com.toxiguard.dashboard.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "watch_sessions")
@Data
public class ContentConsumption {
    @Id
    private String id;
    String title;
    String platform;
    String link;
    @Field("timestamp_start")
    LocalDateTime watchedAt;
    @Field("watch_duration")
    long watchDuration;
    @Field("video_duration")
    long videoDuration;
    @Field("predicted_class_index")
    long predictedClassIndex;
    @Field("predicted_class_label")
    String predictedClassLabel;
    Double confidence;
    @Field("all_probabilities")
    List<Double> allProbabilities;
    @Field("watch_percentage")
    Double watchPercentage;
    @Field("content_type")
    String contentType;
}
