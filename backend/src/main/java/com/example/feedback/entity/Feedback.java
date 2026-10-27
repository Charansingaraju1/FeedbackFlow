package com.example.feedback.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Section A: Student & Academic Information
    @NotBlank(message = "Student name is required")
    @Column(name = "student_name", nullable = false)
    private String studentName;

    @NotBlank(message = "Course name is required")
    @Column(name = "course_name", nullable = false)
    private String courseName;

    @Column(name = "department")
    private String department;

    @Column(name = "academic_year")
    private String academicYear;

    @Column(name = "semester")
    private String semester;

    @Column(name = "section")
    private String section;

    @Column(name = "faculty_name")
    private String facultyName;

    // Core / Overall Rating (1 to 5)
    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be between 1 and 5")
    @Max(value = 5, message = "Rating must be between 1 and 5")
    @Column(name = "rating", nullable = false)
    private Integer rating;

    // Section B: Faculty Teaching Feedback (1 to 5)
    @Column(name = "teaching_clarity")
    private Integer teachingClarity;

    @Column(name = "subject_knowledge")
    private Integer subjectKnowledge;

    @Column(name = "student_engagement")
    private Integer studentEngagement;

    @Column(name = "doubt_clarification")
    private Integer doubtClarification;

    @Column(name = "class_punctuality")
    private Integer classPunctuality;

    @Column(name = "real_world_examples")
    private Integer realWorldExamples;

    // Section C: Course & Curriculum Feedback (1 to 5)
    @Column(name = "syllabus_pace")
    private Integer syllabusPace;

    @Column(name = "course_objectives")
    private Integer courseObjectives;

    @Column(name = "assessment_relevance")
    private Integer assessmentRelevance;

    @Column(name = "workload_reasonable")
    private Integer workloadReasonable;

    @Column(name = "study_materials")
    private Integer studyMaterials;

    @Column(name = "practical_application")
    private Integer practicalApplication;

    // Section D: Laboratory & Learning Resources (1 to 5, Optional)
    @Column(name = "has_lab_evaluation")
    private Boolean hasLabEvaluation = false;

    @Column(name = "lab_adequacy")
    private Integer labAdequacy;

    @Column(name = "equipment_availability")
    private Integer equipmentAvailability;

    @Column(name = "practical_organization")
    private Integer practicalOrganization;

    @Column(name = "classroom_comfort")
    private Integer classroomComfort;

    @Column(name = "library_resources")
    private Integer libraryResources;

    // Section E: Overall Student Experience & Qualitative Written Feedback
    @Column(name = "faculty_satisfaction")
    private Integer facultySatisfaction;

    @Column(name = "confidence_gained")
    private Integer confidenceGained;

    @Column(name = "recommend_course")
    private Integer recommendCourse;

    @NotBlank(message = "Comment is required")
    @Column(name = "comment", nullable = false, columnDefinition = "TEXT")
    private String comment;

    @Column(name = "liked_most", columnDefinition = "TEXT")
    private String likedMost;

    @Column(name = "improvement_areas", columnDefinition = "TEXT")
    private String improvementAreas;

    @Column(name = "suggestions", columnDefinition = "TEXT")
    private String suggestions;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Feedback() {
    }

    public Feedback(String studentName, String courseName, Integer rating, String comment) {
        this.studentName = studentName;
        this.courseName = courseName;
        this.rating = rating;
        this.comment = comment;
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
