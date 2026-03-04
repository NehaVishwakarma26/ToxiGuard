package com.toxiguard.dashboard.dto;

import lombok.Data;

@Data
public class ContentQualityDTO {
    long weekScore;
    long dayScore;
    long watchTimeSeconds;
    String productiveDay;
}
