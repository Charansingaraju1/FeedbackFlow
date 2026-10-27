package com.example.feedback.service;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.entity.Feedback;
import com.example.feedback.repository.FeedbackRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Transactional
    public Feedback submitFeedback(FeedbackRequest request) {
        Feedback feedback = new Feedback(
                request.getStudentName().trim(),
                request.getCourseName().trim(),
                request.getRating(),
                request.getComment().trim()
        );
        return feedbackRepository.save(feedback);
    }

    @Transactional(readOnly = true)
    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<Feedback> getFeedbackByRating(Integer rating) {
        if (rating == null || rating < 1 || rating > 5) {
            throw new IllegalArgumentException("Rating filter must be an integer between 1 and 5");
        }
        return feedbackRepository.findByRatingOrderByCreatedAtDesc(rating);
    }

    @Transactional(readOnly = true)
    public double getAverageRating() {
        Double avg = feedbackRepository.calculateAverageRating();
        if (avg == null || avg == 0.0) {
            return 0.0;
        }
        return BigDecimal.valueOf(avg).setScale(1, RoundingMode.HALF_UP).doubleValue();
    }

    @Transactional(readOnly = true)
    public long getTotalFeedbackCount() {
        return feedbackRepository.count();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFeedback", getTotalFeedbackCount());
        stats.put("averageRating", getAverageRating());
        return stats;
    }
}
