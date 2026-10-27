package com.example.feedback.dto;

import jakarta.validation.constraints.*;

public class FeedbackRequest {

    @NotBlank(message = "Student name cannot be blank")
    private String studentName;

    @NotBlank(message = "Course name cannot be blank")
    private String courseName;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer rating;

    @NotBlank(message = "Comment cannot be blank")
    private String comment;

    public FeedbackRequest() {
    }

    public FeedbackRequest(String studentName, String courseName, Integer rating, String comment) {
        this.studentName = studentName;
        this.courseName = courseName;
        this.rating = rating;
        this.comment = comment;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getCourseName() {
        return courseName;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
