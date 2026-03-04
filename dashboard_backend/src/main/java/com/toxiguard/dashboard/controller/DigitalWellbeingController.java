package com.toxiguard.dashboard.controller;

import com.toxiguard.dashboard.dto.ContentQualityDTO;
import com.toxiguard.dashboard.service.ContentQualityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.view.ContentNegotiatingViewResolver;

@RestController
public class DigitalWellbeingController {
    @Autowired
    ContentQualityService contentQualityService;

    @GetMapping("/api/digitalwellbeing/contentQuality/{extensionId}")
    public ContentQualityDTO getContentMetrics(@PathVariable String extensionId){
        return contentQualityService.getContentMetrics(extensionId);
    }
}
