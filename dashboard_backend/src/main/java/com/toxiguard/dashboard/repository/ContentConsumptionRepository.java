package com.toxiguard.dashboard.repository;

import com.toxiguard.dashboard.model.ContentConsumption;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContentConsumptionRepository extends MongoRepository<ContentConsumption,String> {
}
