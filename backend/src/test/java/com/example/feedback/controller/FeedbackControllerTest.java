package com.example.feedback.controller;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.entity.Feedback;
import com.example.feedback.service.FeedbackService;
import com.example.feedback.security.JwtUtil;
import com.example.feedback.security.JwtAuthenticationFilter;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(FeedbackController.class)
@org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc(addFilters = false)
class FeedbackControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private FeedbackService feedbackService;

    @MockBean
    private JwtUtil jwtUtil;

    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Test
    void testSubmitValidFeedback() throws Exception {
        Feedback feedback = new Feedback("Bob", "Java 101", 5, "Great course");
        feedback.setId(1L);

        when(feedbackService.submitFeedback(any(FeedbackRequest.class))).thenReturn(feedback);

        FeedbackRequest request = new FeedbackRequest("Bob", "Java 101", 5, "Great course");

        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.studentName").value("Bob"))
                .andExpect(jsonPath("$.rating").value(5));
    }

    @Test
    void testSubmitBlankStudentNameRejected() throws Exception {
        FeedbackRequest request = new FeedbackRequest("", "Java 101", 5, "Great course");

        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.studentName").exists());
    }

    @Test
    void testSubmitRatingZeroRejected() throws Exception {
        FeedbackRequest request = new FeedbackRequest("Bob", "Java 101", 0, "Great course");

        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.rating").exists());
    }

    @Test
    void testSubmitRatingSixRejected() throws Exception {
        FeedbackRequest request = new FeedbackRequest("Bob", "Java 101", 6, "Great course");

        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.rating").exists());
    }

    @Test
    void testSubmitDecimalRatingRejected() throws Exception {
        String json = "{\"studentName\":\"Bob\",\"courseName\":\"Java 101\",\"rating\":3.5,\"comment\":\"Good\"}";

        mockMvc.perform(post("/api/feedback")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetStats() throws Exception {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFeedback", 3L);
        stats.put("averageRating", 4.3);

        when(feedbackService.getStatistics()).thenReturn(stats);

        mockMvc.perform(get("/api/feedback/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalFeedback").value(3))
                .andExpect(jsonPath("$.averageRating").value(4.3));
    }

    @Test
    void testGetFeedbackFiltered() throws Exception {
        Feedback feedback = new Feedback("Bob", "Java 101", 4, "Good course");
        feedback.setId(2L);

        when(feedbackService.getFeedbackByRating(4)).thenReturn(Collections.singletonList(feedback));

        mockMvc.perform(get("/api/feedback?rating=4"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].rating").value(4));
    }

    @Test
    void testGetFeedbackInvalidRatingFilterRejected() throws Exception {
        mockMvc.perform(get("/api/feedback?rating=99"))
                .andExpect(status().isBadRequest());
    }
}
