package com.carbonlite.service;

import com.carbonlite.entity.CarbonLog;
import com.carbonlite.repository.CarbonLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarbonLogService {

    private final CarbonLogRepository carbonLogRepository;

    public CarbonLogService(CarbonLogRepository carbonLogRepository) {
        this.carbonLogRepository = carbonLogRepository;
    }

    public List<CarbonLog> getLogs(Long userId) {
        return carbonLogRepository.findByUserId(userId);
    }
}
