package com.toxiguard.dashboard.repository;

import com.toxiguard.dashboard.model.CommentEvent;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentEventRepository extends MongoRepository<CommentEvent,String> {
    List<CommentEvent> findByExtensionId(String id);

    long countByExtensionId(String id);

    List<CommentEvent> findByExtensionId(String extensionId, Sort sort);
}
