package com.devansh.docintel.repository;

import com.devansh.docintel.entity.ChunkEmbedding;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ChunkEmbeddingRepository extends JpaRepository<ChunkEmbedding, UUID> {
}
