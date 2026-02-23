package com.devansh.docintel.service.processing;

import java.util.List;

public interface TextEmbeddingClient {
    List<Double> embed(String text);
}
