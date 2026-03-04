package com.toxiguard.dashboard.dto;

import lombok.Data;

@Data
public class DigitalDietDTO {
    Double educational;
    Double entertainment;
    Double toxic;
    Double neutral;
    String topConsumedCategory;
    long educationalTime;
    long entertainmentTime;
    long toxicTime;
    long neutralTime;
}
