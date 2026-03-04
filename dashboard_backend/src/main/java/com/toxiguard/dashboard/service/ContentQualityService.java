package com.toxiguard.dashboard.service;

import com.toxiguard.dashboard.dto.ContentQualityDTO;
import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.Aggregation;

import org.springframework.data.mongodb.core.aggregation.AggregationResults;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Arrays;
import java.util.Date;

@Service
public class ContentQualityService {

    @Autowired
    private MongoTemplate mongoTemplate;
    String collectionName="watch_sessions";
    public Long getWeeklyQualityScore(String extensionId){
        Date sevenDaysAgo = new Date(System.currentTimeMillis() - 7L*24*60*60*1000);
        // 1 filter by extension_id and timestamp_start
        // 2 calculate engagemenet by watch_duration/videoDuration
        // 3 then base score according to type of content
        // 4 then short penalty
        // 5 then create new document and multiply all these scores
        // 6 then summ all score and watch time as total watch time
        // 7
        Aggregation agg = Aggregation.newAggregation(

                Aggregation.match(
                        Criteria.where("extension_id").is(extensionId)
                                .and("timestamp_start").gte(sevenDaysAgo)
                ),

                context -> new Document("$addFields",
                        new Document("engagement",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$video_duration", 0)),
                                        0,
                                        new Document("$divide", Arrays.asList("$watch_duration", "$video_duration"))
                                ))
                        ).append("baseScore",
                                new Document("$switch",
                                        new Document("branches", Arrays.asList(
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Educational / Productive"))).append("then",100),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Neutral"))).append("then",70),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Entertainment"))).append("then",50),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Negative"))).append("then",20)
                                        )).append("default",50)
                                )
                        ).append("shortPenalty",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$content_type","Short")),
                                        0.9,
                                        1.0
                                ))
                        )
                ),

                context -> new Document("$addFields",
                        new Document("weightedScore",
                                new Document("$multiply", Arrays.asList(
                                        "$baseScore",
                                        "$engagement",
                                        "$confidence",
                                        "$watch_duration",
                                        "$shortPenalty"
                                ))
                        )
                ),

                Aggregation.group()
                        .sum("weightedScore").as("totalWeightedScore")
                        .sum("watch_duration").as("totalWatchTime"),

                context -> new Document("$project",
                        new Document("weeklyQualityScore",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$totalWatchTime", 0)),
                                        0,
                                        new Document("$round", Arrays.asList(
                                                new Document("$divide", Arrays.asList("$totalWeightedScore", "$totalWatchTime")),
                                                0
                                        ))
                                ))
                        )
                )
        );

        AggregationResults<Document> result =
                mongoTemplate.aggregate(agg, collectionName, Document.class);

        Document doc = result.getUniqueMappedResult();

        return doc != null ? ((Number) doc.get("weeklyQualityScore")).longValue() : 0L;
    }
    public Long todayQualityScore(String extensionId){
        LocalDate today = LocalDate.now();
        Date startOfDay = Date.from(today.atStartOfDay(ZoneId.systemDefault()).toInstant());
        Date endOfDay = Date.from(today.plusDays(1).atStartOfDay(ZoneId.systemDefault()).toInstant());
        Aggregation agg = Aggregation.newAggregation(

                Aggregation.match(
                        Criteria.where("extension_id").is(extensionId)
                                .and("timestamp_start").gte(startOfDay).lt(endOfDay)
                ),

                context -> new Document("$addFields",
                        new Document("engagement",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$video_duration", 0)),
                                        0,
                                        new Document("$divide", Arrays.asList("$watch_duration", "$video_duration"))
                                ))
                        ).append("baseScore",
                                new Document("$switch",
                                        new Document("branches", Arrays.asList(
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Educational / Productive"))).append("then",100),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Neutral"))).append("then",70),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Entertainment"))).append("then",50),
                                                new Document("case", new Document("$eq", Arrays.asList("$predicted_class_label","Negative"))).append("then",20)
                                        )).append("default",50)
                                )
                        ).append("shortPenalty",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$content_type","Short")),
                                        0.9,
                                        1.0
                                ))
                        )
                ),

                context -> new Document("$addFields",
                        new Document("weightedScore",
                                new Document("$multiply", Arrays.asList(
                                        "$baseScore",
                                        "$engagement",
                                        "$confidence",
                                        "$watch_duration",
                                        "$shortPenalty"
                                ))
                        )
                ),

                Aggregation.group()
                        .sum("weightedScore").as("totalWeightedScore")
                        .sum("watch_duration").as("totalWatchTime"),

                context -> new Document("$project",
                        new Document("todayQualityScore",
                                new Document("$cond", Arrays.asList(
                                        new Document("$eq", Arrays.asList("$totalWatchTime", 0)),
                                        0,
                                        new Document("$round", Arrays.asList(
                                                new Document("$divide", Arrays.asList("$totalWeightedScore", "$totalWatchTime")),
                                                0
                                        ))
                                ))
                        )
                )
        );

        AggregationResults<Document> result =
                mongoTemplate.aggregate(agg, collectionName, Document.class);

        Document doc = result.getUniqueMappedResult();
        return doc != null && doc.get("todayQualityScore") != null
                ? ((Number) doc.get("todayQualityScore")).longValue()
                : 0L;
    }
    public Long totalWatchTime(String extensionId){
        Date sevenDaysAgo = new Date(System.currentTimeMillis() - 7L*24*60*60*1000);
        Aggregation agg = Aggregation.newAggregation(

                Aggregation.match(
                        Criteria.where("extension_id").is(extensionId)
                                .and("timestamp_start").gte(sevenDaysAgo)
                ),
                Aggregation.group().sum("watch_duration").as("totalWatchTime")
                );
    AggregationResults<Document> result =
            mongoTemplate.aggregate(agg, collectionName, Document.class);

        Document doc = result.getUniqueMappedResult();

        // Return 0 if no records found
        return doc != null && doc.get("totalWatchTime") != null
                ? ((Number) doc.get("totalWatchTime")).longValue()
                : 0L;
    }
    public String mostProductiveDay(String extensionId){

        Date sevenDaysAgo = new Date(System.currentTimeMillis() - 7L*24*60*60*1000);

        Aggregation agg = Aggregation.newAggregation(

                Aggregation.match(
                        Criteria.where("extension_id").is(extensionId)
                                .and("predicted_class_label").is("Educational / Productive")
                                .and("timestamp_start").gte(sevenDaysAgo)
                ),

                context -> new Document("$addFields",
                        new Document("dayOfWeek",
                                new Document("$dayOfWeek", "$timestamp_start")
                        )
                ),

                Aggregation.group("dayOfWeek")
                        .count().as("count"),

                Aggregation.sort(Sort.Direction.DESC, "count"),

                Aggregation.limit(1),

                context -> new Document("$project",
                        new Document("mostProductiveDay",
                                new Document("$arrayElemAt", Arrays.asList(
                                        Arrays.asList("Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"),
                                        new Document("$subtract", Arrays.asList("$_id", 1))
                                ))
                        ).append("videoCount", "$count")
                )
        );

        AggregationResults<Document> result =
                mongoTemplate.aggregate(agg, collectionName, Document.class);

        Document doc = result.getUniqueMappedResult();

        return doc != null ? doc.getString("mostProductiveDay") : "No Data";
    }
    public ContentQualityDTO getContentMetrics(String extensionId){
        ContentQualityDTO contentQualityDTO= new ContentQualityDTO();
        contentQualityDTO.setWeekScore(getWeeklyQualityScore(extensionId));
        contentQualityDTO.setDayScore(todayQualityScore(extensionId));
        contentQualityDTO.setProductiveDay(mostProductiveDay(extensionId));
        contentQualityDTO.setWatchTimeSeconds(totalWatchTime(extensionId));
        return contentQualityDTO;
    }
}
