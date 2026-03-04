package com.toxiguard.dashboard.controller;

import com.toxiguard.dashboard.dto.CommentDTO;
import com.toxiguard.dashboard.dto.DashboardSummaryDTO;
import com.toxiguard.dashboard.dto.WeeklyStatsDTO;
import com.toxiguard.dashboard.service.DashboardService;
import lombok.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class DashboardController {
    @Autowired
    DashboardService dashboardService;
    @GetMapping("/api/dashboard/summary/{id}")
    public DashboardSummaryDTO dashboardSummary(@PathVariable String id){
        return dashboardService.getDashboardService(id);
    }
    @GetMapping("/api/dashboard/weekstats/{id}")
    public List<WeeklyStatsDTO> weeklyStats(@PathVariable String id){
        return dashboardService.getWeeklyStats(id);
    }
    @GetMapping("/api/dashboard/toptoxic/{id}")
    public List<CommentDTO> getTop5ToxicComments(@PathVariable String id){
        return dashboardService.getTop5ToxicComments(id);
    }

}
