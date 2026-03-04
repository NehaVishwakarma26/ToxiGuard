package com.toxiguard.dashboard.service;

import com.toxiguard.dashboard.dto.*;
import com.toxiguard.dashboard.model.CommentEvent;
import com.toxiguard.dashboard.repository.CommentEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.*;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class DashboardService {
    @Autowired
    CommentEventRepository commentEventRepository;

    @Autowired
    MongoTemplate mongoTemplate;

    public long countTotalCommentsForExtensionId(String id){
        return commentEventRepository.countByExtensionId(id);
    }
    public long countToxicCommentsForExtensionId(String id){
        List<CommentEvent> comments=commentEventRepository.findByExtensionId(id);
        long count = comments.stream().filter(comment -> comment.isToxic()).count();
        return count;
    }
    public DashboardSummaryDTO getDashboardService(String id){
        System.out.println(id);
        long totalComments=countTotalCommentsForExtensionId(id);
        long toxicComments=countToxicCommentsForExtensionId(id);
        long safeCount=totalComments-toxicComments;
        double toxicityPercentage=(toxicComments*100.0)/totalComments;
        DashboardSummaryDTO dashboardSummaryDTO = new DashboardSummaryDTO();
        dashboardSummaryDTO.setSafeComments(safeCount);
        dashboardSummaryDTO.setToxicComments(toxicComments);
        dashboardSummaryDTO.setToxicityPercentage(toxicityPercentage);
        dashboardSummaryDTO.setTotalComments(totalComments);
        return dashboardSummaryDTO;

    }

    public PlatformDistributionDTO getPlatformDistributionData(String id){
        MatchOperation matchStage = Aggregation.match(
                Criteria.where("extension_id").is(id)
        );

        GroupOperation groupStage = Aggregation.group("platform")
                .count().as("comments")
                .sum(ConditionalOperators
                        .when(Criteria.where("is_toxic").is(true))
                        .then(1)
                        .otherwise(0))
                .as("toxicComments");

        Aggregation aggregation = Aggregation.newAggregation(
                matchStage,
                groupStage
        );

        AggregationResults<PlatformStatsDTO> results =
                mongoTemplate.aggregate(
                        aggregation,
                        "comments",
                        PlatformStatsDTO.class
                );
        PlatformDistributionDTO response = new PlatformDistributionDTO();
        response.setPlatformDistribution(results.getMappedResults());

        return response;
    }

    public List<WeeklyStatsDTO> getWeeklyStats(String id){
        MatchOperation matchStage = Aggregation.match(
                Criteria.where("extension_id").is(id)
        );
        ProjectionOperation projectStage = Aggregation.project()
                .andExpression("dayOfWeek(created_at)").as("dayNumber")
                .and("is_toxic").as("is_toxic");
        GroupOperation groupStage = Aggregation.group("dayNumber")
                .count().as("total")
                .sum(
                        ConditionalOperators
                                .when(Criteria.where("is_toxic").is(true))
                                .then(1)
                                .otherwise(0)
                ).as("toxic");
        ProjectionOperation finalProject = Aggregation.project()
                .andExpression("_id").as("dayNumber")
                .and("total").as("total")
                .and("toxic").as("toxic")
                .andExpression("total - toxic").as("safe")
                .and(
                        ArrayOperators.ArrayElemAt.arrayOf(
                                Arrays.asList("Sun","Mon","Tue","Wed","Thu","Fri","Sat")
                        ).elementAt(
                                ArithmeticOperators.Subtract.valueOf("_id").subtract(1)
                        )
                ).as("day");
        SortOperation sortStage = Aggregation.sort(Sort.by("dayNumber"));
        Aggregation aggregation = Aggregation.newAggregation(
                matchStage,
                projectStage,
                groupStage,
                finalProject,
                sortStage
        );
        AggregationResults<WeeklyStatsDTO> r =
                mongoTemplate.aggregate(
                        aggregation,
                        "comments",
                        WeeklyStatsDTO.class
                );
        List<WeeklyStatsDTO>  results=r.getMappedResults();
        List<String> allDays =Arrays.asList("Sun","Mon","Tue","Wed","Thu","Fri","Sat");
        Map<String,WeeklyStatsDTO> mp= new HashMap<>();
        for(WeeklyStatsDTO x:results){
            mp.put(x.getDay(),x);
        }
        List<WeeklyStatsDTO> finalList=new ArrayList<>();
        for(String x:allDays){
            if(mp.containsKey(x)){
                finalList.add(mp.get(x));
            }
            else{
                WeeklyStatsDTO temp = new WeeklyStatsDTO();
                temp.setDay(x);
                temp.setSafe(0);
                temp.setTotal(0);
                temp.setToxic(0);
                finalList.add(temp);
            }
        }
        return finalList;
    }

    public List<CommentDTO> getTop5ToxicComments(String extensionId) {

        MatchOperation matchStage = Aggregation.match(
                Criteria.where("extension_id").is(extensionId)
        );

        SortOperation sortStage = Aggregation.sort(
                Sort.Direction.DESC,
                "probability_scores.toxic"
        );

        LimitOperation limitStage = Aggregation.limit(5);

        ProjectionOperation projectStage = Aggregation.project()
                .and("text").as("text")
                .and("id").as("id")
                .and("categories").as("categories")
                .and("probability_scores").as("probabilityScores")
                .and("platform").as("platform")
                .and("created_at").as("createdAt")
                .andExpression("probability_scores.toxic * 100")
                .as("toxicPercentage");

        Aggregation aggregation = Aggregation.newAggregation(
                matchStage,
                sortStage,
                limitStage,
                projectStage
        );

        AggregationResults<CommentDTO> results =
                mongoTemplate.aggregate(
                        aggregation,
                        "comments",
                        CommentDTO.class
                );

        return results.getMappedResults();
    }
}
