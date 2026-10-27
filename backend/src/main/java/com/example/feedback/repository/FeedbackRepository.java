package com.example.feedback.repository;

import com.example.feedback.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findAllByOrderByCreatedAtDesc();

    List<Feedback> findByRatingOrderByCreatedAtDesc(Integer rating);

    @Query("SELECT COALESCE(AVG(f.rating), 0.0) FROM Feedback f")
    Double calculateAverageRating();
}
