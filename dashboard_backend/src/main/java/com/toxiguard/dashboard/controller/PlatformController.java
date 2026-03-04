package com.toxiguard.dashboard.controller;

import com.toxiguard.dashboard.dto.PlatformDistributionDTO;
import com.toxiguard.dashboard.dto.PlatformStatsDTO;
import com.toxiguard.dashboard.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class PlatformController {
    @Autowired
    DashboardService dashboardService;

    @GetMapping("/api/dashboard/platform/{id}")
    public PlatformDistributionDTO platformStats(@PathVariable  String id){
        return dashboardService.getPlatformDistributionData(id);
    }
}
