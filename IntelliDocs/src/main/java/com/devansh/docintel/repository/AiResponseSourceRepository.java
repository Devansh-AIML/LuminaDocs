package com.devansh.docintel.repository;

import com.devansh.docintel.entity.AiResponseSource;
import com.devansh.docintel.entity.AiResponseSourceId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AiResponseSourceRepository extends JpaRepository<AiResponseSource, AiResponseSourceId> {
}
