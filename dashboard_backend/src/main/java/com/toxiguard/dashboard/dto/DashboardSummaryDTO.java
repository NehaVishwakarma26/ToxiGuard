package com.toxiguard.dashboard.dto;

import lombok.Data;

@Data
public class DashboardSummaryDTO {
    long totalComments;
    long toxicComments;
    long safeComments;
    double toxicityPercentage;
}
