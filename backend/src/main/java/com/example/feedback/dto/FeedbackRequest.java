package com.example.feedback.dto;

import jakarta.validation.constraints.*;

public class FeedbackRequest {

    // Section A: Academic Context
    @NotBlank(message = "Student name is required")
    private String studentName;

    @NotBlank(message = "Course name is required")
    private String courseName;

    private String department;
    private String academicYear;
    private String semester;
    private String section;
    private String facultyName;

    // Overall Rating
    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer rating;

    // Section B: Teaching Feedback
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer teachingClarity;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer subjectKnowledge;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer studentEngagement;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer doubtClarification;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer classPunctuality;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer realWorldExamples;

    // Section C: Course & Curriculum Feedback
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer syllabusPace;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer courseObjectives;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer assessmentRelevance;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer workloadReasonable;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer studyMaterials;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer practicalApplication;

    // Section D: Laboratory & Learning Resources (Optional)
    private Boolean hasLabEvaluation = false;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer labAdequacy;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer equipmentAvailability;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer practicalOrganization;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer classroomComfort;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer libraryResources;

    // Section E: Overall Student Experience & Qualitative Written Feedback
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer facultySatisfaction;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer confidenceGained;

    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    private Integer recommendCourse;

    @NotBlank(message = "Comment is required")
    private String comment;

    private String likedMost;
    private String improvementAreas;
    private String suggestions;

    public FeedbackRequest() {
    }

    public FeedbackRequest(String studentName, String courseName, Integer rating, String comment) {
        this.studentName = studentName;
        this.courseName = courseName;
        this.rating = rating;
        this.comment = comment;
    }

    // Getters and Setters
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getAcademicYear() { return academicYear; }
    public void setAcademicYear(String academicYear) { this.academicYear = academicYear; }

    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }

    public String getSection() { return section; }
    public void setSection(String section) { this.section = section; }

    public String getFacultyName() { return facultyName; }
    public void setFacultyName(String facultyName) { this.facultyName = facultyName; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public Integer getTeachingClarity() { return teachingClarity; }
    public void setTeachingClarity(Integer teachingClarity) { this.teachingClarity = teachingClarity; }

    public Integer getSubjectKnowledge() { return subjectKnowledge; }
    public void setSubjectKnowledge(Integer subjectKnowledge) { this.subjectKnowledge = subjectKnowledge; }

    public Integer getStudentEngagement() { return studentEngagement; }
    public void setStudentEngagement(Integer studentEngagement) { this.studentEngagement = studentEngagement; }

    public Integer getDoubtClarification() { return doubtClarification; }
    public void setDoubtClarification(Integer doubtClarification) { this.doubtClarification = doubtClarification; }

    public Integer getClassPunctuality() { return classPunctuality; }
    public void setClassPunctuality(Integer classPunctuality) { this.classPunctuality = classPunctuality; }

    public Integer getRealWorldExamples() { return realWorldExamples; }
    public void setRealWorldExamples(Integer realWorldExamples) { this.realWorldExamples = realWorldExamples; }

    public Integer getSyllabusPace() { return syllabusPace; }
    public void setSyllabusPace(Integer syllabusPace) { this.syllabusPace = syllabusPace; }

    public Integer getCourseObjectives() { return courseObjectives; }
    public void setCourseObjectives(Integer courseObjectives) { this.courseObjectives = courseObjectives; }

    public Integer getAssessmentRelevance() { return assessmentRelevance; }
    public void setAssessmentRelevance(Integer assessmentRelevance) { this.assessmentRelevance = assessmentRelevance; }

    public Integer getWorkloadReasonable() { return workloadReasonable; }
    public void setWorkloadReasonable(Integer workloadReasonable) { this.workloadReasonable = workloadReasonable; }

    public Integer getStudyMaterials() { return studyMaterials; }
    public void setStudyMaterials(Integer studyMaterials) { this.studyMaterials = studyMaterials; }

    public Integer getPracticalApplication() { return practicalApplication; }
    public void setPracticalApplication(Integer practicalApplication) { this.practicalApplication = practicalApplication; }

    public Boolean getHasLabEvaluation() { return hasLabEvaluation; }
    public void setHasLabEvaluation(Boolean hasLabEvaluation) { this.hasLabEvaluation = hasLabEvaluation; }

    public Integer getLabAdequacy() { return labAdequacy; }
    public void setLabAdequacy(Integer labAdequacy) { this.labAdequacy = labAdequacy; }

    public Integer getEquipmentAvailability() { return equipmentAvailability; }
    public void setEquipmentAvailability(Integer equipmentAvailability) { this.equipmentAvailability = equipmentAvailability; }

    public Integer getPracticalOrganization() { return practicalOrganization; }
    public void setPracticalOrganization(Integer practicalOrganization) { this.practicalOrganization = practicalOrganization; }

    public Integer getClassroomComfort() { return classroomComfort; }
    public void setClassroomComfort(Integer classroomComfort) { this.classroomComfort = classroomComfort; }

    public Integer getLibraryResources() { return libraryResources; }
    public void setLibraryResources(Integer libraryResources) { this.libraryResources = libraryResources; }

    public Integer getFacultySatisfaction() { return facultySatisfaction; }
    public void setFacultySatisfaction(Integer facultySatisfaction) { this.facultySatisfaction = facultySatisfaction; }

    public Integer getConfidenceGained() { return confidenceGained; }
    public void setConfidenceGained(Integer confidenceGained) { this.confidenceGained = confidenceGained; }

    public Integer getRecommendCourse() { return recommendCourse; }
    public void setRecommendCourse(Integer recommendCourse) { this.recommendCourse = recommendCourse; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public String getLikedMost() { return likedMost; }
    public void setLikedMost(String likedMost) { this.likedMost = likedMost; }

    public String getImprovementAreas() { return improvementAreas; }
    public void setImprovementAreas(String improvementAreas) { this.improvementAreas = improvementAreas; }

    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }
}
