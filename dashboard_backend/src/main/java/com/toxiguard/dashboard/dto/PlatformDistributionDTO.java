package com.toxiguard.dashboard.dto;

import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
public class PlatformDistributionDTO {
    List<PlatformStatsDTO> platformDistribution;
}
