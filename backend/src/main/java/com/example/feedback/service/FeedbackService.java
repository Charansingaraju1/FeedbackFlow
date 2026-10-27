package com.example.feedback.service;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.entity.Feedback;
import com.example.feedback.repository.FeedbackRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Transactional
    public Feedback submitFeedback(FeedbackRequest request) {
        Feedback feedback = new Feedback();
        feedback.setStudentName(request.getStudentName().trim());
        feedback.setCourseName(request.getCourseName().trim());
        feedback.setRating(request.getRating());
        feedback.setComment(request.getComment().trim());

        // Academic details
        feedback.setDepartment(request.getDepartment() != null ? request.getDepartment().trim() : null);
        feedback.setAcademicYear(request.getAcademicYear() != null ? request.getAcademicYear().trim() : null);
        feedback.setSemester(request.getSemester() != null ? request.getSemester().trim() : null);
        feedback.setSection(request.getSection() != null ? request.getSection().trim() : null);
        feedback.setFacultyName(request.getFacultyName() != null ? request.getFacultyName().trim() : null);

        // Teaching feedback
        feedback.setTeachingClarity(request.getTeachingClarity());
        feedback.setSubjectKnowledge(request.getSubjectKnowledge());
        feedback.setStudentEngagement(request.getStudentEngagement());
        feedback.setDoubtClarification(request.getDoubtClarification());
        feedback.setClassPunctuality(request.getClassPunctuality());
        feedback.setRealWorldExamples(request.getRealWorldExamples());

        // Course feedback
        feedback.setSyllabusPace(request.getSyllabusPace());
        feedback.setCourseObjectives(request.getCourseObjectives());
        feedback.setAssessmentRelevance(request.getAssessmentRelevance());
        feedback.setWorkloadReasonable(request.getWorkloadReasonable());
        feedback.setStudyMaterials(request.getStudyMaterials());
        feedback.setPracticalApplication(request.getPracticalApplication());

        // Lab feedback
        feedback.setHasLabEvaluation(Boolean.TRUE.equals(request.getHasLabEvaluation()));
        if (Boolean.TRUE.equals(request.getHasLabEvaluation())) {
            feedback.setLabAdequacy(request.getLabAdequacy());
            feedback.setEquipmentAvailability(request.getEquipmentAvailability());
            feedback.setPracticalOrganization(request.getPracticalOrganization());
            feedback.setClassroomComfort(request.getClassroomComfort());
            feedback.setLibraryResources(request.getLibraryResources());
        }

        // Overall experience & written feedback
        feedback.setFacultySatisfaction(request.getFacultySatisfaction());
        feedback.setConfidenceGained(request.getConfidenceGained());
        feedback.setRecommendCourse(request.getRecommendCourse());
        feedback.setLikedMost(request.getLikedMost() != null ? request.getLikedMost().trim() : null);
        feedback.setImprovementAreas(request.getImprovementAreas() != null ? request.getImprovementAreas().trim() : null);
        feedback.setSuggestions(request.getSuggestions() != null ? request.getSuggestions().trim() : null);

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
    public List<Feedback> getFeedbackWithFilters(Integer rating, String department, String academicYear,
                                                String semester, String courseName, String facultyName, String search) {
        if (rating != null && (rating < 1 || rating > 5)) {
            throw new IllegalArgumentException("Rating filter must be an integer between 1 and 5");
        }
        return feedbackRepository.findWithFilters(rating, department, academicYear, semester, courseName, facultyName, search);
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
        List<Feedback> all = feedbackRepository.findAll();
        long total = all.size();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFeedback", total);
        stats.put("averageRating", getAverageRating());

        if (total == 0) {
            stats.put("facultyTeachingAverage", 0.0);
            stats.put("courseCurriculumAverage", 0.0);
            stats.put("labFacilitiesAverage", 0.0);
            stats.put("ratingDistribution", Map.of(1, 0, 2, 0, 3, 0, 4, 0, 5, 0));
            stats.put("courseAverages", Collections.emptyList());
            stats.put("facultyAverages", Collections.emptyList());
            stats.put("topStrengths", Collections.emptyList());
            stats.put("areasForImprovement", Collections.emptyList());
            return stats;
        }

        // Rating distribution
        Map<Integer, Integer> distribution = new HashMap<>();
        for (int i = 1; i <= 5; i++) distribution.put(i, 0);
        for (Feedback f : all) {
            if (f.getRating() != null && f.getRating() >= 1 && f.getRating() <= 5) {
                distribution.put(f.getRating(), distribution.get(f.getRating()) + 1);
            }
        }
        stats.put("ratingDistribution", distribution);

        // Section averages & question-level metrics
        Map<String, List<Integer>> criteriaScores = new HashMap<>();
        criteriaScores.put("Teaching Clarity", new ArrayList<>());
        criteriaScores.put("Subject Knowledge", new ArrayList<>());
        criteriaScores.put("Student Engagement", new ArrayList<>());
        criteriaScores.put("Doubt Clarification", new ArrayList<>());
        criteriaScores.put("Class Punctuality", new ArrayList<>());
        criteriaScores.put("Real-World Examples", new ArrayList<>());
        criteriaScores.put("Syllabus Pace", new ArrayList<>());
        criteriaScores.put("Course Objectives", new ArrayList<>());
        criteriaScores.put("Assessment Relevance", new ArrayList<>());
        criteriaScores.put("Workload Balance", new ArrayList<>());
        criteriaScores.put("Study Materials", new ArrayList<>());
        criteriaScores.put("Practical Learning", new ArrayList<>());
        criteriaScores.put("Lab Facilities", new ArrayList<>());
        criteriaScores.put("Equipment & Software", new ArrayList<>());
        criteriaScores.put("Practical Organization", new ArrayList<>());
        criteriaScores.put("Classroom Comfort", new ArrayList<>());
        criteriaScores.put("Library & Digital Resources", new ArrayList<>());

        List<Integer> allTeaching = new ArrayList<>();
        List<Integer> allCurriculum = new ArrayList<>();
        List<Integer> allLab = new ArrayList<>();

        Map<String, List<Integer>> courseScores = new HashMap<>();
        Map<String, List<Integer>> facultyScores = new HashMap<>();

        for (Feedback f : all) {
            // Course
            if (f.getCourseName() != null && f.getRating() != null) {
                courseScores.computeIfAbsent(f.getCourseName(), k -> new ArrayList<>()).add(f.getRating());
            }
            // Faculty
            if (f.getFacultyName() != null && !f.getFacultyName().isBlank() && f.getRating() != null) {
                facultyScores.computeIfAbsent(f.getFacultyName(), k -> new ArrayList<>()).add(f.getRating());
            }

            // Teaching items
            addScore(f.getTeachingClarity(), criteriaScores.get("Teaching Clarity"), allTeaching);
            addScore(f.getSubjectKnowledge(), criteriaScores.get("Subject Knowledge"), allTeaching);
            addScore(f.getStudentEngagement(), criteriaScores.get("Student Engagement"), allTeaching);
            addScore(f.getDoubtClarification(), criteriaScores.get("Doubt Clarification"), allTeaching);
            addScore(f.getClassPunctuality(), criteriaScores.get("Class Punctuality"), allTeaching);
            addScore(f.getRealWorldExamples(), criteriaScores.get("Real-World Examples"), allTeaching);

            // Curriculum items
            addScore(f.getSyllabusPace(), criteriaScores.get("Syllabus Pace"), allCurriculum);
            addScore(f.getCourseObjectives(), criteriaScores.get("Course Objectives"), allCurriculum);
            addScore(f.getAssessmentRelevance(), criteriaScores.get("Assessment Relevance"), allCurriculum);
            addScore(f.getWorkloadReasonable(), criteriaScores.get("Workload Balance"), allCurriculum);
            addScore(f.getStudyMaterials(), criteriaScores.get("Study Materials"), allCurriculum);
            addScore(f.getPracticalApplication(), criteriaScores.get("Practical Learning"), allCurriculum);

            // Lab items
            if (Boolean.TRUE.equals(f.getHasLabEvaluation())) {
                addScore(f.getLabAdequacy(), criteriaScores.get("Lab Facilities"), allLab);
                addScore(f.getEquipmentAvailability(), criteriaScores.get("Equipment & Software"), allLab);
                addScore(f.getPracticalOrganization(), criteriaScores.get("Practical Organization"), allLab);
                addScore(f.getClassroomComfort(), criteriaScores.get("Classroom Comfort"), allLab);
                addScore(f.getLibraryResources(), criteriaScores.get("Library & Digital Resources"), allLab);
            }
        }

        stats.put("facultyTeachingAverage", calcAvg(allTeaching));
        stats.put("courseCurriculumAverage", calcAvg(allCurriculum));
        stats.put("labFacilitiesAverage", calcAvg(allLab));

        // Course breakdown
        List<Map<String, Object>> courseSummaries = new ArrayList<>();
        courseScores.forEach((name, scores) -> {
            Map<String, Object> c = new HashMap<>();
            c.put("courseName", name);
            c.put("count", scores.size());
            c.put("averageRating", calcAvg(scores));
            courseSummaries.add(c);
        });
        courseSummaries.sort((a, b) -> Double.compare((Double) b.get("averageRating"), (Double) a.get("averageRating")));
        stats.put("courseAverages", courseSummaries);

        // Faculty breakdown
        List<Map<String, Object>> facultySummaries = new ArrayList<>();
        facultyScores.forEach((name, scores) -> {
            Map<String, Object> fc = new HashMap<>();
            fc.put("facultyName", name);
            fc.put("count", scores.size());
            fc.put("averageRating", calcAvg(scores));
            facultySummaries.add(fc);
        });
        facultySummaries.sort((a, b) -> Double.compare((Double) b.get("averageRating"), (Double) a.get("averageRating")));
        stats.put("facultyAverages", facultySummaries);

        // Top strengths and areas for improvement
        List<Map.Entry<String, Double>> rankedCriteria = new ArrayList<>();
        criteriaScores.forEach((crit, scores) -> {
            if (!scores.isEmpty()) {
                rankedCriteria.add(Map.entry(crit, calcAvg(scores)));
            }
        });
        rankedCriteria.sort((a, b) -> Double.compare(b.getValue(), a.getValue()));

        List<Map<String, Object>> strengths = new ArrayList<>();
        for (int i = 0; i < Math.min(3, rankedCriteria.size()); i++) {
            Map<String, Object> m = new HashMap<>();
            m.put("criteria", rankedCriteria.get(i).getKey());
            m.put("score", rankedCriteria.get(i).getValue());
            strengths.add(m);
        }
        stats.put("topStrengths", strengths);

        List<Map<String, Object>> improvements = new ArrayList<>();
        for (int i = Math.max(0, rankedCriteria.size() - 3); i < rankedCriteria.size(); i++) {
            Map<String, Object> m = new HashMap<>();
            m.put("criteria", rankedCriteria.get(i).getKey());
            m.put("score", rankedCriteria.get(i).getValue());
            improvements.add(m);
        }
        Collections.reverse(improvements);
        stats.put("areasForImprovement", improvements);

        return stats;
    }

    private void addScore(Integer val, List<Integer> list, List<Integer> totalList) {
        if (val != null && val >= 1 && val <= 5) {
            list.add(val);
            totalList.add(val);
        }
    }

    private double calcAvg(List<Integer> scores) {
        if (scores == null || scores.isEmpty()) return 0.0;
        double sum = 0;
        for (int s : scores) sum += s;
        return BigDecimal.valueOf(sum / scores.size()).setScale(1, RoundingMode.HALF_UP).doubleValue();
    }
}
