package com.devansh.docintel.repository;

import com.devansh.docintel.entity.AiResponseLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AiResponseLogRepository extends JpaRepository<AiResponseLog, UUID> {
}
