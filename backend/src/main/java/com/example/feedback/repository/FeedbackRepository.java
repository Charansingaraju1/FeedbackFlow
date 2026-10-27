package com.example.feedback.repository;

import com.example.feedback.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findAllByOrderByCreatedAtDesc();

    List<Feedback> findByRatingOrderByCreatedAtDesc(Integer rating);

    @Query("SELECT COALESCE(AVG(f.rating), 0.0) FROM Feedback f")
    Double calculateAverageRating();

    @Query("SELECT f FROM Feedback f WHERE " +
           "(:rating IS NULL OR f.rating = :rating) AND " +
           "(:department IS NULL OR :department = '' OR LOWER(f.department) = LOWER(:department)) AND " +
           "(:academicYear IS NULL OR :academicYear = '' OR f.academicYear = :academicYear) AND " +
           "(:semester IS NULL OR :semester = '' OR f.semester = :semester) AND " +
           "(:courseName IS NULL OR :courseName = '' OR LOWER(f.courseName) LIKE LOWER(CONCAT('%', :courseName, '%'))) AND " +
           "(:facultyName IS NULL OR :facultyName = '' OR LOWER(f.facultyName) LIKE LOWER(CONCAT('%', :facultyName, '%'))) AND " +
           "(:search IS NULL OR :search = '' OR " +
           " LOWER(f.courseName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " LOWER(f.studentName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           " (f.facultyName IS NOT NULL AND LOWER(f.facultyName) LIKE LOWER(CONCAT('%', :search, '%'))) OR " +
           " (f.department IS NOT NULL AND LOWER(f.department) LIKE LOWER(CONCAT('%', :search, '%')))) " +
           "ORDER BY f.createdAt DESC")
    List<Feedback> findWithFilters(
        @Param("rating") Integer rating,
        @Param("department") String department,
        @Param("academicYear") String academicYear,
        @Param("semester") String semester,
        @Param("courseName") String courseName,
        @Param("facultyName") String facultyName,
        @Param("search") String search
    );
}
