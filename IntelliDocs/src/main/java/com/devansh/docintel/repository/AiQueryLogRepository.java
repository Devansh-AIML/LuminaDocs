package com.devansh.docintel.repository;

import com.devansh.docintel.entity.AiQueryLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AiQueryLogRepository extends JpaRepository<AiQueryLog, UUID> {
}
