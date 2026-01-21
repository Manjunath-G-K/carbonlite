package com.carbonlite.repository;

import com.carbonlite.entity.CarbonLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
public interface CarbonLogRepository extends JpaRepository<CarbonLog, Long> {
    List<CarbonLog> findByUserId(Long userId);
}
