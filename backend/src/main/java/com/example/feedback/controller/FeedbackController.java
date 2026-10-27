package com.example.feedback.controller;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.entity.Feedback;
import com.example.feedback.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "${cors.allowed-origins:*}", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.OPTIONS})
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping
    public ResponseEntity<Feedback> submitFeedback(@Valid @RequestBody FeedbackRequest request) {
        Feedback saved = feedbackService.submitFeedback(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getFeedback(
            @RequestParam(required = false) Integer rating,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String academicYear,
            @RequestParam(required = false) String semester,
            @RequestParam(required = false) String courseName,
            @RequestParam(required = false) String facultyName,
            @RequestParam(required = false) String search) {

        if (rating != null && (rating < 1 || rating > 5)) {
            throw new IllegalArgumentException("Rating filter must be an integer between 1 and 5");
        }

        boolean hasFilters = (department != null && !department.isBlank())
                || (academicYear != null && !academicYear.isBlank())
                || (semester != null && !semester.isBlank())
                || (courseName != null && !courseName.isBlank())
                || (facultyName != null && !facultyName.isBlank())
                || (search != null && !search.isBlank());

        if (hasFilters) {
            return ResponseEntity.ok(feedbackService.getFeedbackWithFilters(rating, department, academicYear, semester, courseName, facultyName, search));
        }

        if (rating != null) {
            return ResponseEntity.ok(feedbackService.getFeedbackByRating(rating));
        }

        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    @GetMapping("/average-rating")
    public ResponseEntity<Map<String, Object>> getAverageRating() {
        double avg = feedbackService.getAverageRating();
        return ResponseEntity.ok(Collections.singletonMap("averageRating", avg));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(feedbackService.getStatistics());
    }
}
