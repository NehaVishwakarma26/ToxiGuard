package com.toxiguard.dashboard.dto;

import lombok.Data;
import org.springframework.data.annotation.Id;

@Data
public class PlatformStatsDTO {
    @Id
    String platform;
    long comments;
    long toxicComments;
}
