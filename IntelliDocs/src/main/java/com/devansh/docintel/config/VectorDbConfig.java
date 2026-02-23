package com.devansh.docintel.config;

import com.devansh.docintel.vector.PgVectorStore;
import com.devansh.docintel.vector.VectorStoreClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class VectorDbConfig {

    @Bean
    public VectorStoreClient vectorStoreClient(PgVectorStore pgVectorStore) {
        return pgVectorStore;
    }
}
