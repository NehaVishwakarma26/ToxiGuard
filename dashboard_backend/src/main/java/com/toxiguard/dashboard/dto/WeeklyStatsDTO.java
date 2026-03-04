package com.toxiguard.dashboard.dto;

import lombok.Data;

@Data
public class WeeklyStatsDTO {
    String day;
    long total;
    long toxic;
    long safe;
}
