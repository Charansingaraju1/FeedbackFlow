package com.example.feedback.service;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.entity.Feedback;
import com.example.feedback.repository.FeedbackRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FeedbackServiceTest {

    @Mock
    private FeedbackRepository feedbackRepository;

    @InjectMocks
    private FeedbackService feedbackService;

    private Feedback sampleFeedback;

    @BeforeEach
    void setUp() {
        sampleFeedback = new Feedback("Alice Smith", "Computer Science 101", 5, "Excellent instructor!");
        sampleFeedback.setId(1L);
        sampleFeedback.setDepartment("Computer Science & Engineering");
        sampleFeedback.setFacultyName("Dr. Rao");
    }

    @Test
    void testSubmitFeedback() {
        FeedbackRequest request = new FeedbackRequest("Alice Smith", "Computer Science 101", 5, "Excellent instructor!");
        request.setDepartment("Computer Science & Engineering");
        request.setFacultyName("Dr. Rao");
        when(feedbackRepository.save(any(Feedback.class))).thenReturn(sampleFeedback);

        Feedback result = feedbackService.submitFeedback(request);
        assertNotNull(result);
        assertEquals("Alice Smith", result.getStudentName());
        assertEquals(5, result.getRating());
        assertEquals("Computer Science & Engineering", result.getDepartment());
        verify(feedbackRepository, times(1)).save(any(Feedback.class));
    }

    @Test
    void testGetAllFeedback() {
        when(feedbackRepository.findAllByOrderByCreatedAtDesc()).thenReturn(Collections.singletonList(sampleFeedback));

        List<Feedback> list = feedbackService.getAllFeedback();
        assertEquals(1, list.size());
        assertEquals("Alice Smith", list.get(0).getStudentName());
    }

    @Test
    void testGetFeedbackByRating() {
        when(feedbackRepository.findByRatingOrderByCreatedAtDesc(5)).thenReturn(Collections.singletonList(sampleFeedback));

        List<Feedback> list = feedbackService.getFeedbackByRating(5);
        assertEquals(1, list.size());
        assertEquals(5, list.get(0).getRating());
    }

    @Test
    void testGetFeedbackByInvalidRatingThrows() {
        assertThrows(IllegalArgumentException.class, () -> feedbackService.getFeedbackByRating(0));
        assertThrows(IllegalArgumentException.class, () -> feedbackService.getFeedbackByRating(6));
    }

    @Test
    void testGetAverageRatingWhenEmpty() {
        when(feedbackRepository.calculateAverageRating()).thenReturn(0.0);

        double avg = feedbackService.getAverageRating();
        assertEquals(0.0, avg);
    }

    @Test
    void testGetAverageRatingCalculation() {
        when(feedbackRepository.calculateAverageRating()).thenReturn(4.666666);

        double avg = feedbackService.getAverageRating();
        assertEquals(4.7, avg);
    }

    @Test
    void testGetStatistics() {
        when(feedbackRepository.findAll()).thenReturn(Collections.singletonList(sampleFeedback));
        when(feedbackRepository.calculateAverageRating()).thenReturn(5.0);

        Map<String, Object> stats = feedbackService.getStatistics();
        assertEquals(1L, stats.get("totalFeedback"));
        assertEquals(5.0, stats.get("averageRating"));
        assertNotNull(stats.get("ratingDistribution"));
    }
}
