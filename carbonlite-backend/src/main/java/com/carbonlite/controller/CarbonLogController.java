package com.carbonlite.controller;

import com.carbonlite.entity.CarbonLog;
import com.carbonlite.service.CarbonLogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/carbon")
@CrossOrigin
public class CarbonLogController {

    private final CarbonLogService carbonLogService;

    public CarbonLogController(CarbonLogService carbonLogService) {
        this.carbonLogService = carbonLogService;
    }

    @GetMapping("/{userId}")
    public List<CarbonLog> getLogs(@PathVariable Long userId) {
        return carbonLogService.getLogs(userId);
    }
}
