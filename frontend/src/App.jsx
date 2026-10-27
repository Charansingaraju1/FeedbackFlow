import React, { useState, useEffect, useCallback, useMemo } from 'react'

const RAW_API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/feedback'
const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '')
const AUTH_API_URL = API_BASE_URL.endsWith('/feedback') 
  ? API_BASE_URL.slice(0, -9) + '/auth' 
  : API_BASE_URL + '/auth'

const DEPARTMENTS = [
  'Computer Science & Engineering (CSE)',
  'Artificial Intelligence & Machine Learning (AI & ML)',
  'Data Science (DS)',
  'Information Technology (IT)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering (ME)',
  'Civil Engineering (CE)',
  'School of Pharmacy',
  'Master of Business Administration (MBA)',
  'Other / Interdisciplinary'
]

const ACADEMIC_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post Graduate']
const SEMESTERS = ['Semester I', 'Semester II']
const SECTIONS = ['Section A', 'Section B', 'Section C', 'Section D', 'Not Applicable']

const RATING_DESCRIPTIONS = {
  1: '1 — Poor',
  2: '2 — Fair',
  3: '3 — Good',
  4: '4 — Very Good',
  5: '5 — Excellent'
}

// Interactive Star Rating Component
function StarRating({ value, onChange, label, disabled = false, required = false, idPrefix = 'star' }) {
  const [hovered, setHovered] = useState(0)
  const displayVal = hovered || value || 0

  return (
    <div className="star-field-group">
      {label && (
        <div className="star-field-header">
          <label className="field-label">
            {label} {required && <span className="req-dot">*</span>}
          </label>
          <span className="rating-desc-badge">
            {displayVal > 0 ? RATING_DESCRIPTIONS[displayVal] : 'Select rating'}
          </span>
        </div>
      )}
      <div className="star-rating-row" role="radiogroup" aria-label={label || 'Rating'}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            id={`${idPrefix}-${star}`}
            className={`star-btn ${star <= displayVal ? 'filled' : 'empty'} ${hovered === star ? 'hovered' : ''}`}
            disabled={disabled}
            onClick={() => onChange(star)}
            onMouseEnter={() => !disabled && setHovered(star)}
            onMouseLeave={() => !disabled && setHovered(0)}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  // Authentication state (persistent via localStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('feedbackflow_auth')
      return stored ? JSON.parse(stored) : null
    } catch (e) {
      return null
    }
  })
  const [authModal, setAuthModal] = useState(null) // 'login', 'register', or null
  const [showPassword, setShowPassword] = useState(false)
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [loginForm, setLoginForm] = useState({ usernameOrEmail: '', password: '' })
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    role: 'STUDENT',
    department: 'Computer Science & Engineering (CSE)'
  })

  // Navigation tabs
  const [activeTab, setActiveTab] = useState('form') // 'form', 'feedbacks', 'insights'

  // Section A: Student & Academic Info
  const [studentName, setStudentName] = useState('')
  const [department, setDepartment] = useState('Computer Science & Engineering (CSE)')
  const [academicYear, setAcademicYear] = useState('3rd Year')
  const [semester, setSemester] = useState('Semester I')
  const [section, setSection] = useState('Section A')
  const [courseName, setCourseName] = useState('')
  const [facultyName, setFacultyName] = useState('')

  // Section B: Faculty Teaching (1-5)
  const [teachingClarity, setTeachingClarity] = useState(4)
  const [subjectKnowledge, setSubjectKnowledge] = useState(5)
  const [studentEngagement, setStudentEngagement] = useState(4)
  const [doubtClarification, setDoubtClarification] = useState(4)
  const [classPunctuality, setClassPunctuality] = useState(5)
  const [realWorldExamples, setRealWorldExamples] = useState(4)

  // Section C: Course & Curriculum (1-5)
  const [syllabusPace, setSyllabusPace] = useState(4)
  const [courseObjectives, setCourseObjectives] = useState(4)
  const [assessmentRelevance, setAssessmentRelevance] = useState(4)
  const [workloadReasonable, setWorkloadReasonable] = useState(4)
  const [studyMaterials, setStudyMaterials] = useState(4)
  const [practicalApplication, setPracticalApplication] = useState(4)

  // Section D: Laboratory & Facilities (Optional)
  const [hasLabEvaluation, setHasLabEvaluation] = useState(false)
  const [labAdequacy, setLabAdequacy] = useState(4)
  const [equipmentAvailability, setEquipmentAvailability] = useState(4)
  const [practicalOrganization, setPracticalOrganization] = useState(4)
  const [classroomComfort, setClassroomComfort] = useState(4)
  const [libraryResources, setLibraryResources] = useState(4)

  // Section E: Overall & Qualitative
  const [rating, setRating] = useState(5) // Primary required course rating
  const [facultySatisfaction, setFacultySatisfaction] = useState(5)
  const [confidenceGained, setConfidenceGained] = useState(4)
  const [recommendCourse, setRecommendCourse] = useState(5)
  const [comment, setComment] = useState('') // Primary required comment
  const [likedMost, setLikedMost] = useState('')
  const [improvementAreas, setImprovementAreas] = useState('')
  const [suggestions, setSuggestions] = useState('')

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [successSubmission, setSuccessSubmission] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedFeedbackModal, setSelectedFeedbackModal] = useState(null)

  // Filtering state
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL')
  const [selectedRatingFilter, setSelectedRatingFilter] = useState('ALL')
  const [selectedYearFilter, setSelectedYearFilter] = useState('ALL')

  // Data from backend
  const [feedbackList, setFeedbackList] = useState([])
  const [stats, setStats] = useState({
    totalFeedback: 0,
    averageRating: 0.0,
    facultyTeachingAverage: 0.0,
    courseCurriculumAverage: 0.0,
    labFacilitiesAverage: 0.0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    courseAverages: [],
    facultyAverages: [],
    topStrengths: [],
    areasForImprovement: []
  })

  // Fetch statistics from backend
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`)
      if (!response.ok) throw new Error(`Stats fetch failed: ${response.status}`)
      const data = await response.json()
      setStats({
        totalFeedback: data.totalFeedback ?? 0,
        averageRating: data.averageRating ?? 0.0,
        facultyTeachingAverage: data.facultyTeachingAverage ?? 0.0,
        courseCurriculumAverage: data.courseCurriculumAverage ?? 0.0,
        labFacilitiesAverage: data.labFacilitiesAverage ?? 0.0,
        ratingDistribution: data.ratingDistribution || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        courseAverages: data.courseAverages || [],
        facultyAverages: data.facultyAverages || [],
        topStrengths: data.topStrengths || [],
        areasForImprovement: data.areasForImprovement || []
      })
    } catch (err) {
      console.error('Error fetching statistics:', err)
    }
  }, [])

  // Fetch feedback list from backend
  const fetchFeedback = useCallback(async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedRatingFilter !== 'ALL') params.append('rating', selectedRatingFilter)
      if (selectedDeptFilter !== 'ALL') params.append('department', selectedDeptFilter)
      if (selectedYearFilter !== 'ALL') params.append('academicYear', selectedYearFilter)
      if (searchQuery.trim()) params.append('search', searchQuery.trim())

      const url = `${API_BASE_URL}${params.toString() ? '?' + params.toString() : ''}`
      const response = await fetch(url)
      if (!response.ok) throw new Error(`Failed to load feedback: ${response.status}`)
      const data = await response.json()
      setFeedbackList(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Error fetching feedback:', err)
      setErrorMessage('Could not load feedback records. Please ensure backend is running.')
    } finally {
      setIsLoading(false)
    }
  }, [selectedRatingFilter, selectedDeptFilter, selectedYearFilter, searchQuery])

  // Auto-sync authenticated student context into feedback form
  useEffect(() => {
    if (currentUser && currentUser.role === 'ROLE_STUDENT') {
      if (currentUser.fullName) setStudentName(currentUser.fullName)
      if (currentUser.department) setDepartment(currentUser.department)
    }
  }, [currentUser])

  // Initial load
  useEffect(() => {
    fetchStats()
    fetchFeedback()
  }, [fetchStats, fetchFeedback])

  // Handle User Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setAuthError('')
    if (!loginForm.usernameOrEmail.trim() || !loginForm.password) {
      setAuthError('Please enter both username/email and password.')
      return
    }

    setAuthLoading(true)
    try {
      const response = await fetch(`${AUTH_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please check your credentials.')
      }

      setCurrentUser(data)
      localStorage.setItem('feedbackflow_auth', JSON.stringify(data))
      setAuthModal(null)
      setLoginForm({ usernameOrEmail: '', password: '' })
      if (data.role === 'ROLE_STUDENT') {
        if (data.fullName) setStudentName(data.fullName)
        if (data.department) setDepartment(data.department)
      }
    } catch (err) {
      setAuthError(err.message)
    } finally {
      setAuthLoading(false)
    }
  }

  // Handle User Registration
  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setAuthError('')

    if (!registerForm.username.trim() || !registerForm.email.trim() || !registerForm.fullName.trim() || !registerForm.password) {
      setAuthError('All fields marked with an asterisk are required.')
      return
    }
    if (registerForm.password.length < 6) {
      setAuthError('Password must be at least 6 characters long.')
      return
    }

    setAuthLoading(true)
    try {
      const response = await fetch(`${AUTH_API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm)
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.')
      }

      setCurrentUser(data)
      localStorage.setItem('feedbackflow_auth', JSON.stringify(data))
      setAuthModal(null)
      setRegisterForm({
        username: '',
        email: '',
        password: '',
        fullName: '',
        role: 'STUDENT',
        department: 'Computer Science & Engineering (CSE)'
      })
      if (data.role === 'ROLE_STUDENT') {
        if (data.fullName) setStudentName(data.fullName)
        if (data.department) setDepartment(data.department)
      }
    } catch (err) {
      setAuthError(err.message)
    } finally {
      setAuthLoading(false)
    }
  }

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('feedbackflow_auth')
  }

  // Reset just form inputs
  const resetFormInputs = () => {
    setStudentName('')
    setDepartment('Computer Science & Engineering (CSE)')
    setAcademicYear('3rd Year')
    setSemester('Semester I')
    setSection('Section A')
    setCourseName('')
    setFacultyName('')
    setTeachingClarity(4)
    setSubjectKnowledge(5)
    setStudentEngagement(4)
    setDoubtClarification(4)
    setClassPunctuality(5)
    setRealWorldExamples(4)
    setSyllabusPace(4)
    setCourseObjectives(4)
    setAssessmentRelevance(4)
    setWorkloadReasonable(4)
    setStudyMaterials(4)
    setPracticalApplication(4)
    setHasLabEvaluation(false)
    setLabAdequacy(4)
    setEquipmentAvailability(4)
    setPracticalOrganization(4)
    setClassroomComfort(4)
    setLibraryResources(4)
    setRating(5)
    setFacultySatisfaction(5)
    setConfidenceGained(4)
    setRecommendCourse(5)
    setComment('')
    setLikedMost('')
    setImprovementAreas('')
    setSuggestions('')
  }

  // Full reset (when user clicks Reset button)
  const handleReset = () => {
    resetFormInputs()
    setErrorMessage('')
    setSuccessSubmission(null)
  }

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    // Client validation
    if (!studentName.trim()) {
      setErrorMessage('Student Name is required.')
      return
    }
    if (!courseName.trim()) {
      setErrorMessage('Course / Subject Name is required.')
      return
    }
    if (!comment.trim()) {
      setErrorMessage('Overall feedback comment is required.')
      return
    }
    if (rating < 1 || rating > 5) {
      setErrorMessage('Please select an overall course rating between 1 and 5.')
      return
    }

    const payload = {
      studentName: studentName.trim(),
      courseName: courseName.trim(),
      rating: Number(rating),
      comment: comment.trim(),
      department,
      academicYear,
      semester,
      section,
      facultyName: facultyName.trim() || null,
      teachingClarity: Number(teachingClarity),
      subjectKnowledge: Number(subjectKnowledge),
      studentEngagement: Number(studentEngagement),
      doubtClarification: Number(doubtClarification),
      classPunctuality: Number(classPunctuality),
      realWorldExamples: Number(realWorldExamples),
      syllabusPace: Number(syllabusPace),
      courseObjectives: Number(courseObjectives),
      assessmentRelevance: Number(assessmentRelevance),
      workloadReasonable: Number(workloadReasonable),
      studyMaterials: Number(studyMaterials),
      practicalApplication: Number(practicalApplication),
      hasLabEvaluation: Boolean(hasLabEvaluation),
      labAdequacy: hasLabEvaluation ? Number(labAdequacy) : null,
      equipmentAvailability: hasLabEvaluation ? Number(equipmentAvailability) : null,
      practicalOrganization: hasLabEvaluation ? Number(practicalOrganization) : null,
      classroomComfort: hasLabEvaluation ? Number(classroomComfort) : null,
      libraryResources: hasLabEvaluation ? Number(libraryResources) : null,
      facultySatisfaction: Number(facultySatisfaction),
      confidenceGained: Number(confidenceGained),
      recommendCourse: Number(recommendCourse),
      likedMost: likedMost.trim() || null,
      improvementAreas: improvementAreas.trim() || null,
      suggestions: suggestions.trim() || null
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const serverMsg = errorData.message || (errorData.errors ? Object.values(errorData.errors).join(', ') : 'Submission rejected.')
        throw new Error(serverMsg)
      }

      const savedData = await response.json()
      setSuccessSubmission(savedData)
      resetFormInputs()
      fetchStats()
      fetchFeedback()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error('Submission error:', err)
      setErrorMessage(err.message || 'Failed to submit feedback. Check server connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Filter feedback on client side
  const filteredList = useMemo(() => {
    return feedbackList.filter((fb) => {
      if (selectedRatingFilter !== 'ALL' && fb.rating !== Number(selectedRatingFilter)) return false
      if (selectedDeptFilter !== 'ALL' && fb.department !== selectedDeptFilter) return false
      if (selectedYearFilter !== 'ALL' && fb.academicYear !== selectedYearFilter) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchStudent = fb.studentName?.toLowerCase().includes(q)
        const matchCourse = fb.courseName?.toLowerCase().includes(q)
        const matchFaculty = fb.facultyName?.toLowerCase().includes(q)
        const matchComment = fb.comment?.toLowerCase().includes(q)
        const matchDept = fb.department?.toLowerCase().includes(q)
        if (!matchStudent && !matchCourse && !matchFaculty && !matchComment && !matchDept) return false
      }
      return true
    })
  }, [feedbackList, selectedRatingFilter, selectedDeptFilter, selectedYearFilter, searchQuery])

  return (
    <div className="anurag-app-wrapper">
      {/* Top University Branding Header */}
      <header className="campus-header">
        <div className="header-inner container">
          <div className="brand-crest">
            <div className="crest-glyph">AU</div>
            <div className="crest-text">
              <span className="crest-sub">ANURAG UNIVERSITY • HYDERABAD</span>
              <h1 className="brand-title">FeedbackFlow</h1>
            </div>
          </div>
          <p className="college-motto">
            “FeedbackFlow helps students share their course and learning experiences so feedback can support continuous academic improvement.”
          </p>
          {/* Authentication & User Identity Bar */}
          <div className="user-auth-bar">
            {currentUser ? (
              <div className="user-profile-badge">
                <span className="user-role-tag">
                  {currentUser.role === 'ROLE_ADMIN' ? '🛡️ Administrator' :
                   currentUser.role === 'ROLE_TEACHER' ? '👨‍🏫 Faculty / Teacher' : '🎓 Student'}
                </span>
                <span className="user-name-display"><strong>{currentUser.fullName}</strong> ({currentUser.username})</span>
                {currentUser.department && <span className="user-dept-display">• {currentUser.department}</span>}
                <button id="logout-btn" className="btn-logout" onClick={handleLogout} title="Sign Out">
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="auth-actions-group">
                <button
                  id="open-login-btn"
                  className="btn-auth-signin"
                  onClick={() => { setAuthError(''); setAuthModal('login'); }}
                >
                  🔑 Sign In
                </button>
                <button
                  id="open-register-btn"
                  className="btn-auth-register"
                  onClick={() => { setAuthError(''); setAuthModal('register'); }}
                >
                  ✨ Create Account
                </button>
              </div>
            )}
          </div>

          <div className="tab-pill-nav">
            <button
              id="tab-form"
              className={`pill-btn ${activeTab === 'form' ? 'active' : ''}`}
              onClick={() => setActiveTab('form')}
            >
              📝 Feedback Form
            </button>
            <button
              id="tab-feedbacks"
              className={`pill-btn ${activeTab === 'feedbacks' ? 'active' : ''}`}
              onClick={() => setActiveTab('feedbacks')}
            >
              📋 Submissions ({stats.totalFeedback})
            </button>
            <button
              id="tab-insights"
              className={`pill-btn ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              📊 Reports & Insights
            </button>
          </div>
        </div>
      </header>

      {/* Metrics Bar */}
      <section className="metrics-banner container">
        <div className="metrics-grid">
          <div className="metric-tile tile-lavender">
            <span className="tile-label">Total Submissions</span>
            <div className="tile-value">{stats.totalFeedback}</div>
            <span className="tile-hint">Active Student Responses</span>
          </div>
          <div className="metric-tile tile-peach">
            <span className="tile-label">Course Overall Avg</span>
            <div className="tile-value">
              {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : '—'} <span className="val-star">★</span>
            </div>
            <span className="tile-hint">Out of 5.0 scale</span>
          </div>
          <div className="metric-tile tile-blue">
            <span className="tile-label">Teaching Quality Avg</span>
            <div className="tile-value">
              {stats.facultyTeachingAverage > 0 ? stats.facultyTeachingAverage.toFixed(1) : '—'} <span className="val-star">★</span>
            </div>
            <span className="tile-hint">Concept Clarity & Engagement</span>
          </div>
          <div className="metric-tile tile-mint">
            <span className="tile-label">Curriculum Avg</span>
            <div className="tile-value">
              {stats.courseCurriculumAverage > 0 ? stats.courseCurriculumAverage.toFixed(1) : '—'} <span className="val-star">★</span>
            </div>
            <span className="tile-hint">Pace, Resources & Applicability</span>
          </div>
          <div className="metric-tile tile-pink">
            <span className="tile-label">Lab & Facilities Avg</span>
            <div className="tile-value">
              {stats.labFacilitiesAverage > 0 ? stats.labFacilitiesAverage.toFixed(1) : '—'} <span className="val-star">★</span>
            </div>
            <span className="tile-hint">Practical Organization & Labs</span>
          </div>
        </div>
      </section>

      {/* Main Content Areas */}
      <main className="container main-content">
        {/* VIEW 1: FEEDBACK QUESTIONNAIRE */}
        {activeTab === 'form' && (
          <div className="form-view-container">
            {/* Success Celebration Alert */}
            {successSubmission && (
              <div className="celebration-card" role="alert">
                <div className="celebration-icon">✨</div>
                <div className="celebration-body">
                  <h3 className="celebration-title">Feedback Submitted Successfully!</h3>
                  <p className="celebration-text">
                    Thank you, <strong>{successSubmission.studentName}</strong>. Your feedback for{' '}
                    <strong>{successSubmission.courseName}</strong> has been saved directly to the MySQL database.
                  </p>
                  <div className="celebration-actions">
                    <button
                      id="view-submissions-btn"
                      className="btn-soft-lavender"
                      onClick={() => {
                        setActiveTab('feedbacks')
                        setSuccessSubmission(null)
                      }}
                    >
                      View in Submissions Explorer →
                    </button>
                    <button
                      id="dismiss-success-btn"
                      className="btn-soft-cream"
                      onClick={() => setSuccessSubmission(null)}
                    >
                      Dismiss & Continue
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="error-banner" role="alert">
                <span className="error-icon">⚠️</span>
                <span>{errorMessage}</span>
                <button className="error-dismiss" onClick={() => setErrorMessage('')}>×</button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="questionnaire-form" noValidate>
              {/* SECTION A */}
              <section className="form-card card-section-a">
                <div className="card-badge badge-lavender">Section A</div>
                <h2 className="section-title">Student & Academic Information</h2>
                <p className="section-subtitle">
                  Provide your academic context. Minimal identifiers are required to respect student privacy.
                </p>

                <div className="form-grid-2col">
                  <div className="form-group">
                    <label htmlFor="studentName" className="field-label">
                      Student Name <span className="req-dot">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      className="text-input"
                      placeholder="e.g. Rahul Sharma"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="department" className="field-label">
                      Department / Programme <span className="req-dot">*</span>
                    </label>
                    <select
                      id="department"
                      className="select-input"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="academicYear" className="field-label">Academic Year</label>
                    <select
                      id="academicYear"
                      className="select-input"
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                    >
                      {ACADEMIC_YEARS.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="semester" className="field-label">Semester</label>
                    <select
                      id="semester"
                      className="select-input"
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                    >
                      {SEMESTERS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="section" className="field-label">Section (Optional)</label>
                    <select
                      id="section"
                      className="select-input"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                    >
                      {SECTIONS.map((sec) => (
                        <option key={sec} value={sec}>{sec}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="courseName" className="field-label">
                      Course / Subject Name <span className="req-dot">*</span>
                    </label>
                    <input
                      id="courseName"
                      type="text"
                      className="text-input"
                      placeholder="e.g. Design & Analysis of Algorithms"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group span-2">
                    <label htmlFor="facultyName" className="field-label">
                      Faculty / Instructor Name
                    </label>
                    <input
                      id="facultyName"
                      type="text"
                      className="text-input"
                      placeholder="e.g. Dr. P. K. Rao (Optional)"
                      value={facultyName}
                      onChange={(e) => setFacultyName(e.target.value)}
                    />
                  </div>
                </div>
              </section>

              {/* SECTION B */}
              <section className="form-card card-section-b">
                <div className="card-badge badge-blue">Section B</div>
                <h2 className="section-title">Faculty Teaching Evaluation</h2>
                <p className="section-subtitle">
                  Rate your faculty’s pedagogical approach, engagement, and subject mastery on a scale from 1 (Poor) to 5 (Excellent).
                </p>

                <div className="ratings-grid">
                  <StarRating
                    idPrefix="tc"
                    label="1. How clearly does the faculty explain concepts?"
                    value={teachingClarity}
                    onChange={setTeachingClarity}
                  />
                  <StarRating
                    idPrefix="sk"
                    label="2. How well does the faculty understand the subject?"
                    value={subjectKnowledge}
                    onChange={setSubjectKnowledge}
                  />
                  <StarRating
                    idPrefix="se"
                    label="3. How effectively does the faculty engage students in class?"
                    value={studentEngagement}
                    onChange={setStudentEngagement}
                  />
                  <StarRating
                    idPrefix="dc"
                    label="4. How well are students' questions and doubts addressed?"
                    value={doubtClarification}
                    onChange={setDoubtClarification}
                  />
                  <StarRating
                    idPrefix="cp"
                    label="5. How regularly does the faculty conduct classes as scheduled?"
                    value={classPunctuality}
                    onChange={setClassPunctuality}
                  />
                  <StarRating
                    idPrefix="rw"
                    label="6. How effectively are real-world examples used during teaching?"
                    value={realWorldExamples}
                    onChange={setRealWorldExamples}
                  />
                </div>
              </section>

              {/* SECTION C */}
              <section className="form-card card-section-c">
                <div className="card-badge badge-mint">Section C</div>
                <h2 className="section-title">Course & Curriculum Delivery</h2>
                <p className="section-subtitle">
                  Evaluate syllabus pacing, assessment relevance, and practical learning depth.
                </p>

                <div className="ratings-grid">
                  <StarRating
                    idPrefix="sp"
                    label="1. Is the syllabus being covered at an appropriate pace?"
                    value={syllabusPace}
                    onChange={setSyllabusPace}
                  />
                  <StarRating
                    idPrefix="co"
                    label="2. Are course objectives explained clearly?"
                    value={courseObjectives}
                    onChange={setCourseObjectives}
                  />
                  <StarRating
                    idPrefix="ar"
                    label="3. Are assignments and assessments relevant to the subject?"
                    value={assessmentRelevance}
                    onChange={setAssessmentRelevance}
                  />
                  <StarRating
                    idPrefix="wr"
                    label="4. Is the academic workload reasonable?"
                    value={workloadReasonable}
                    onChange={setWorkloadReasonable}
                  />
                  <StarRating
                    idPrefix="sm"
                    label="5. Are study materials and resources helpful?"
                    value={studyMaterials}
                    onChange={setStudyMaterials}
                  />
                  <StarRating
                    idPrefix="pa"
                    label="6. Does the course improve practical knowledge and problem-solving?"
                    value={practicalApplication}
                    onChange={setPracticalApplication}
                  />
                </div>
              </section>

              {/* SECTION D (OPTIONAL) */}
              <section className="form-card card-section-d">
                <div className="card-badge badge-pink">Section D (Optional)</div>
                <div className="section-toggle-header">
                  <div>
                    <h2 className="section-title">Laboratory & Learning Resources</h2>
                    <p className="section-subtitle">
                      Evaluate practical labs, campus computing facilities, classrooms, and library resources.
                    </p>
                  </div>
                  <label className="toggle-label" htmlFor="hasLabToggle">
                    <input
                      id="hasLabToggle"
                      type="checkbox"
                      className="toggle-checkbox"
                      checked={hasLabEvaluation}
                      onChange={(e) => setHasLabEvaluation(e.target.checked)}
                    />
                    <span className="toggle-custom"></span>
                    <span className="toggle-text">Include Lab & Facilities Review</span>
                  </label>
                </div>

                {hasLabEvaluation && (
                  <div className="ratings-grid lab-grid-fadein">
                    <StarRating
                      idPrefix="la"
                      label="1. Are laboratory facilities adequate for the subject?"
                      value={labAdequacy}
                      onChange={setLabAdequacy}
                    />
                    <StarRating
                      idPrefix="ea"
                      label="2. Is the necessary equipment or software available?"
                      value={equipmentAvailability}
                      onChange={setEquipmentAvailability}
                    />
                    <StarRating
                      idPrefix="po"
                      label="3. Are practical sessions useful and well organized?"
                      value={practicalOrganization}
                      onChange={setPracticalOrganization}
                    />
                    <StarRating
                      idPrefix="cc"
                      label="4. Are classroom facilities comfortable for learning?"
                      value={classroomComfort}
                      onChange={setClassroomComfort}
                    />
                    <StarRating
                      idPrefix="lr"
                      label="5. Are library and digital learning resources helpful?"
                      value={libraryResources}
                      onChange={setLibraryResources}
                    />
                  </div>
                )}
              </section>

              {/* SECTION E */}
              <section className="form-card card-section-e">
                <div className="card-badge badge-peach">Section E</div>
                <h2 className="section-title">Overall Experience & Constructive Feedback</h2>
                <p className="section-subtitle">
                  Summarize your comprehensive impression and share specific suggestions to help improve the learning experience.
                </p>

                <div className="ratings-grid">
                  <StarRating
                    idPrefix="rating"
                    label="1. Overall Course Rating"
                    value={rating}
                    onChange={setRating}
                    required
                  />
                  <StarRating
                    idPrefix="fs"
                    label="2. Overall Satisfaction with Faculty Teaching"
                    value={facultySatisfaction}
                    onChange={setFacultySatisfaction}
                  />
                  <StarRating
                    idPrefix="cg"
                    label="3. Confidence Gained in the Subject"
                    value={confidenceGained}
                    onChange={setConfidenceGained}
                  />
                  <StarRating
                    idPrefix="rc"
                    label="4. Willingness to Recommend Course to Peers"
                    value={recommendCourse}
                    onChange={setRecommendCourse}
                  />
                </div>

                <div className="feedback-textarea-group">
                  <div className="form-group span-2">
                    <label htmlFor="comment" className="field-label">
                      Overall Comments & Course Summary <span className="req-dot">*</span>
                    </label>
                    <textarea
                      id="comment"
                      className="textarea-input"
                      rows="3"
                      placeholder="Share your overall perspective on the subject, teaching delivery, and learning takeaways..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="likedMost" className="field-label">
                      What did you like most about this course? (Optional)
                    </label>
                    <textarea
                      id="likedMost"
                      className="textarea-input"
                      rows="2"
                      placeholder="e.g. Interactive problem sets, clear code explanations..."
                      value={likedMost}
                      onChange={(e) => setLikedMost(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="improvementAreas" className="field-label">
                      What should be improved? (Optional)
                    </label>
                    <textarea
                      id="improvementAreas"
                      className="textarea-input"
                      rows="2"
                      placeholder="e.g. More practical coding sessions, earlier assignment release..."
                      value={improvementAreas}
                      onChange={(e) => setImprovementAreas(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="form-group span-2">
                    <label htmlFor="suggestions" className="field-label">
                      Suggestions for improving the learning experience at Anurag University (Optional)
                    </label>
                    <textarea
                      id="suggestions"
                      className="textarea-input"
                      rows="2"
                      placeholder="e.g. Modernizing library software licenses, guest lectures from industry experts..."
                      value={suggestions}
                      onChange={(e) => setSuggestions(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </section>

              {/* Form Actions */}
              <div className="form-actions-bar">
                <button
                  type="button"
                  id="reset-btn"
                  className="btn-secondary"
                  onClick={handleReset}
                  disabled={isSubmitting}
                >
                  ↺ Reset Form
                </button>

                <button
                  type="submit"
                  id="submit-feedback-btn"
                  className="btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving Feedback...' : 'Submit Anurag Feedback →'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* VIEW 2: FEEDBACK EXPLORER */}
        {activeTab === 'feedbacks' && (
          <div className="explorer-view-container">
            {/* Filter and Search Bar */}
            <div className="filter-panel-card">
              <div className="search-row">
                <input
                  id="feedback-search-input"
                  type="text"
                  className="search-input"
                  placeholder="🔍 Search by student name, course, faculty, department, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  id="refresh-feedbacks-btn"
                  className="btn-refresh"
                  onClick={() => {
                    fetchStats()
                    fetchFeedback()
                  }}
                  title="Fetch fresh data from MySQL"
                >
                  🔄 Refresh Data
                </button>
              </div>

              <div className="filter-dropdowns-row">
                <div className="filter-select-item">
                  <label htmlFor="filter-dept" className="filter-label">Department:</label>
                  <select
                    id="filter-dept"
                    className="select-input select-filter"
                    value={selectedDeptFilter}
                    onChange={(e) => setSelectedDeptFilter(e.target.value)}
                  >
                    <option value="ALL">All Departments</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-select-item">
                  <label htmlFor="filter-year" className="filter-label">Academic Year:</label>
                  <select
                    id="filter-year"
                    className="select-input select-filter"
                    value={selectedYearFilter}
                    onChange={(e) => setSelectedYearFilter(e.target.value)}
                  >
                    <option value="ALL">All Years</option>
                    {ACADEMIC_YEARS.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-rating-pills">
                  <span className="filter-label">Rating:</span>
                  <div className="pill-group">
                    {['ALL', '5', '4', '3', '2', '1'].map((val) => (
                      <button
                        key={val}
                        id={`filter-pill-${val}`}
                        className={`pill-btn pill-small ${selectedRatingFilter === val ? 'active' : ''}`}
                        onClick={() => setSelectedRatingFilter(val)}
                      >
                        {val === 'ALL' ? 'All Stars' : `${val}★`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* List Results */}
            <div className="submissions-results-header">
              <h3 className="results-count">
                Showing <strong>{filteredList.length}</strong> submission{filteredList.length === 1 ? '' : 's'}
                {selectedRatingFilter !== 'ALL' && ` • Filtered by ${selectedRatingFilter}★`}
                {selectedDeptFilter !== 'ALL' && ` • ${selectedDeptFilter}`}
              </h3>
              {(selectedRatingFilter !== 'ALL' || selectedDeptFilter !== 'ALL' || selectedYearFilter !== 'ALL' || searchQuery) && (
                <button
                  id="clear-filters-btn"
                  className="btn-text-clear"
                  onClick={() => {
                    setSelectedRatingFilter('ALL')
                    setSelectedDeptFilter('ALL')
                    setSelectedYearFilter('ALL')
                    setSearchQuery('')
                  }}
                >
                  Clear All Filters
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Retrieving feedback records from database...</p>
              </div>
            ) : filteredList.length === 0 ? (
              <div className="empty-state-card">
                <div className="empty-icon">🍃</div>
                <h4 className="empty-title">No Feedback Submissions Found</h4>
                <p className="empty-text">
                  There are no feedback records matching the active filter criteria. Try adjusting your filters or submitting a new response.
                </p>
                <button
                  id="empty-go-to-form-btn"
                  className="btn-primary"
                  onClick={() => setActiveTab('form')}
                >
                  + Submit New Feedback
                </button>
              </div>
            ) : (
              <div className="feedback-cards-grid">
                {filteredList.map((fb) => (
                  <article key={fb.id} className="feedback-card">
                    <div className="card-header-bar">
                      <div className="student-badge">
                        <div className="student-avatar">{fb.studentName?.charAt(0).toUpperCase() || 'S'}</div>
                        <div>
                          <h4 className="student-name">{fb.studentName}</h4>
                          <span className="submission-date">
                            {fb.createdAt ? new Date(fb.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            }) : 'Recorded'}
                          </span>
                        </div>
                      </div>
                      <div className="rating-pill-display" title={`${fb.rating} of 5 Stars`}>
                        <span className="stars-val">{fb.rating}.0</span>
                        <span className="stars-icons">{'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}</span>
                      </div>
                    </div>

                    <div className="card-context-tags">
                      {fb.department && <span className="tag tag-lavender">{fb.department}</span>}
                      {fb.academicYear && <span className="tag tag-peach">{fb.academicYear}</span>}
                      {fb.semester && <span className="tag tag-blue">{fb.semester}</span>}
                      {fb.section && fb.section !== 'Not Applicable' && <span className="tag tag-mint">{fb.section}</span>}
                    </div>

                    <div className="card-course-info">
                      <div className="course-line">
                        <span className="meta-icon">📚</span>
                        <strong>{fb.courseName}</strong>
                      </div>
                      {fb.facultyName && (
                        <div className="faculty-line">
                          <span className="meta-icon">👨‍🏫</span>
                          <span>Faculty: {fb.facultyName}</span>
                        </div>
                      )}
                    </div>

                    <div className="card-comment-block">
                      <p className="comment-quote">"{fb.comment}"</p>
                    </div>

                    {/* Quick scores peek if available */}
                    {(fb.teachingClarity || fb.syllabusPace || fb.labAdequacy) && (
                      <div className="scores-peek-row">
                        {fb.teachingClarity && (
                          <span className="score-badge" title="Teaching Clarity">
                            Teaching: {fb.teachingClarity}/5
                          </span>
                        )}
                        {fb.syllabusPace && (
                          <span className="score-badge" title="Syllabus Coverage Pace">
                            Curriculum: {fb.syllabusPace}/5
                          </span>
                        )}
                        {fb.hasLabEvaluation && fb.labAdequacy && (
                          <span className="score-badge" title="Lab Adequacy">
                            Lab: {fb.labAdequacy}/5
                          </span>
                        )}
                      </div>
                    )}

                    <div className="card-footer-action">
                      <button
                        id={`view-detail-btn-${fb.id}`}
                        className="btn-details-link"
                        onClick={() => setSelectedFeedbackModal(fb)}
                      >
                        View Complete Questionnaire Breakdown →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: REPORTS & INSIGHTS */}
        {activeTab === 'insights' && (
          <div className="insights-view-container">
            <div className="insights-header-banner">
              <div>
                <h2 className="insights-title">Academic Feedback Analytics & Reports</h2>
                <p className="insights-desc">
                  Aggregated metrics synthesized across student evaluations to support academic continuous improvement.
                </p>
              </div>
              <div className="disclaimer-chip">
                ℹ️ Academic demonstration metrics derived strictly from stored student responses.
              </div>
            </div>

            <div className="insights-grid-layout">
              {/* Rating Distribution */}
              <div className="insight-card card-distribution">
                <h3 className="card-heading">⭐ Rating Distribution (1 to 5 Stars)</h3>
                <div className="dist-chart">
                  {[5, 4, 3, 2, 1].map((stars) => {
                    const count = stats.ratingDistribution[stars] || 0
                    const total = stats.totalFeedback || 1
                    const pct = Math.round((count / total) * 100)
                    return (
                      <div key={stars} className="dist-row">
                        <span className="dist-star-label">{stars} ★</span>
                        <div className="dist-track">
                          <div
                            className={`dist-fill fill-star-${stars}`}
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                        <span className="dist-count">{count} ({pct}%)</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Course Averages */}
              <div className="insight-card card-course-stats">
                <h3 className="card-heading">📖 Course Average Ratings</h3>
                {stats.courseAverages.length === 0 ? (
                  <p className="no-data-msg">No course ratings recorded yet.</p>
                ) : (
                  <div className="avg-list">
                    {stats.courseAverages.map((c) => (
                      <div key={c.courseName} className="avg-row">
                        <span className="avg-name">{c.courseName}</span>
                        <div className="avg-val-badge">
                          <span className="avg-num">{c.averageRating.toFixed(1)} ★</span>
                          <span className="avg-count">({c.count} review{c.count === 1 ? '' : 's'})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Faculty Averages */}
              <div className="insight-card card-faculty-stats">
                <h3 className="card-heading">👨‍🏫 Faculty Feedback Summary</h3>
                {stats.facultyAverages.length === 0 ? (
                  <p className="no-data-msg">Faculty names not provided in existing records.</p>
                ) : (
                  <div className="avg-list">
                    {stats.facultyAverages.map((f) => (
                      <div key={f.facultyName} className="avg-row">
                        <span className="avg-name">{f.facultyName}</span>
                        <div className="avg-val-badge">
                          <span className="avg-num">{f.averageRating.toFixed(1)} ★</span>
                          <span className="avg-count">({f.count} evaluation{f.count === 1 ? '' : 's'})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Strengths & Improvement Areas */}
              <div className="insight-card card-strengths">
                <h3 className="card-heading">🌟 Key Evaluation Strengths</h3>
                {stats.topStrengths.length === 0 ? (
                  <p className="no-data-msg">Add questionnaire feedback to highlight strengths.</p>
                ) : (
                  <ul className="strength-list">
                    {stats.topStrengths.map((item, idx) => {
                      const text = typeof item === 'object' ? `${item.criteria} (${item.score?.toFixed(1)}★)` : String(item)
                      return (
                        <li key={idx} className="strength-item">
                          <span className="strength-icon">✓</span>
                          <span className="strength-text">{text}</span>
                        </li>
                      )
                    })}
                  </ul>
                )}

                <h3 className="card-heading mt-4">🌱 Areas for Continuous Improvement</h3>
                {stats.areasForImprovement.length === 0 ? (
                  <p className="no-data-msg">No lower ratings flagged for improvement.</p>
                ) : (
                  <ul className="improvement-list">
                    {stats.areasForImprovement.map((item, idx) => {
                      const text = typeof item === 'object' ? `${item.criteria} (${item.score?.toFixed(1)}★)` : String(item)
                      return (
                        <li key={idx} className="improvement-item">
                          <span className="improvement-icon">▲</span>
                          <span className="improvement-text">{text}</span>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: Full Feedback Breakdown */}
      {selectedFeedbackModal && (
        <div className="modal-backdrop" onClick={() => setSelectedFeedbackModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-tag">Anurag University Questionnaire Response</span>
                <h3 className="modal-title">{selectedFeedbackModal.courseName}</h3>
                <p className="modal-subtitle">
                  Evaluated by {selectedFeedbackModal.studentName} • {selectedFeedbackModal.department}
                </p>
              </div>
              <button
                id="close-modal-btn"
                className="modal-close-btn"
                onClick={() => setSelectedFeedbackModal(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body-scroll">
              <div className="modal-section">
                <h4 className="modal-sec-title">Academic Context</h4>
                <div className="modal-data-grid">
                  <div><strong>Student:</strong> {selectedFeedbackModal.studentName}</div>
                  <div><strong>Department:</strong> {selectedFeedbackModal.department || 'N/A'}</div>
                  <div><strong>Year / Sem:</strong> {selectedFeedbackModal.academicYear || 'N/A'} - {selectedFeedbackModal.semester || 'N/A'}</div>
                  <div><strong>Section:</strong> {selectedFeedbackModal.section || 'N/A'}</div>
                  <div><strong>Faculty:</strong> {selectedFeedbackModal.facultyName || 'Not Specified'}</div>
                  <div><strong>Overall Rating:</strong> {selectedFeedbackModal.rating} / 5 ★</div>
                </div>
              </div>

              {/* Teaching Breakdown */}
              {(selectedFeedbackModal.teachingClarity || selectedFeedbackModal.subjectKnowledge) && (
                <div className="modal-section">
                  <h4 className="modal-sec-title">Faculty Teaching Evaluation (1 to 5)</h4>
                  <div className="modal-scores-list">
                    <div className="score-line">
                      <span>Concept Explanation Clarity:</span>
                      <strong>{selectedFeedbackModal.teachingClarity || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Subject Mastery:</span>
                      <strong>{selectedFeedbackModal.subjectKnowledge || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Class Engagement:</span>
                      <strong>{selectedFeedbackModal.studentEngagement || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Doubt Resolution:</span>
                      <strong>{selectedFeedbackModal.doubtClarification || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Class Regularity & Punctuality:</span>
                      <strong>{selectedFeedbackModal.classPunctuality || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Real-world Applications:</span>
                      <strong>{selectedFeedbackModal.realWorldExamples || '—'} / 5 ★</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Curriculum Breakdown */}
              {(selectedFeedbackModal.syllabusPace || selectedFeedbackModal.courseObjectives) && (
                <div className="modal-section">
                  <h4 className="modal-sec-title">Course & Curriculum Delivery (1 to 5)</h4>
                  <div className="modal-scores-list">
                    <div className="score-line">
                      <span>Syllabus Pacing:</span>
                      <strong>{selectedFeedbackModal.syllabusPace || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Course Objectives Clarity:</span>
                      <strong>{selectedFeedbackModal.courseObjectives || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Assessments Relevance:</span>
                      <strong>{selectedFeedbackModal.assessmentRelevance || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Workload Reasonableness:</span>
                      <strong>{selectedFeedbackModal.workloadReasonable || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Study Materials Quality:</span>
                      <strong>{selectedFeedbackModal.studyMaterials || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Practical Knowledge Gain:</span>
                      <strong>{selectedFeedbackModal.practicalApplication || '—'} / 5 ★</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Lab Breakdown */}
              {selectedFeedbackModal.hasLabEvaluation && (
                <div className="modal-section">
                  <h4 className="modal-sec-title">Laboratory & Campus Facilities (1 to 5)</h4>
                  <div className="modal-scores-list">
                    <div className="score-line">
                      <span>Laboratory Facilities Adequacy:</span>
                      <strong>{selectedFeedbackModal.labAdequacy || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Equipment / Software Availability:</span>
                      <strong>{selectedFeedbackModal.equipmentAvailability || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Practical Organization:</span>
                      <strong>{selectedFeedbackModal.practicalOrganization || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Classroom Comfort:</span>
                      <strong>{selectedFeedbackModal.classroomComfort || '—'} / 5 ★</strong>
                    </div>
                    <div className="score-line">
                      <span>Library & Digital Resources:</span>
                      <strong>{selectedFeedbackModal.libraryResources || '—'} / 5 ★</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Qualitative Comments */}
              <div className="modal-section">
                <h4 className="modal-sec-title">Student Comments & Reflections</h4>
                <div className="modal-text-block">
                  <strong>Overall Comment:</strong>
                  <p>"{selectedFeedbackModal.comment}"</p>
                </div>
                {selectedFeedbackModal.likedMost && (
                  <div className="modal-text-block">
                    <strong>Liked Most:</strong>
                    <p>{selectedFeedbackModal.likedMost}</p>
                  </div>
                )}
                {selectedFeedbackModal.improvementAreas && (
                  <div className="modal-text-block">
                    <strong>Suggested Improvements:</strong>
                    <p>{selectedFeedbackModal.improvementAreas}</p>
                  </div>
                )}
                {selectedFeedbackModal.suggestions && (
                  <div className="modal-text-block">
                    <strong>Anurag University Campus Suggestions:</strong>
                    <p>{selectedFeedbackModal.suggestions}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                id="modal-done-btn"
                className="btn-primary"
                onClick={() => setSelectedFeedbackModal(null)}
              >
                Close Breakdown
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIGN IN MODAL */}
      {authModal === 'login' && (
        <div className="modal-backdrop" onClick={() => setAuthModal(null)}>
          <div className="modal-card modal-auth-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-tag">Anurag University Portal</span>
                <h3 className="modal-title">Sign In to FeedbackFlow</h3>
                <p className="modal-subtitle">Access your student, faculty, or administrative dashboard</p>
              </div>
              <button id="close-login-modal-btn" className="modal-close-btn" onClick={() => setAuthModal(null)}>✕</button>
            </div>

            <form onSubmit={handleLoginSubmit} className="auth-form" noValidate>
              <div className="modal-body-scroll">
                {authError && (
                  <div className="error-banner" role="alert">
                    <span className="error-icon">⚠️</span>
                    <span>{authError}</span>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="login-username" className="field-label">
                    Username or Email Address <span className="req-dot">*</span>
                  </label>
                  <input
                    id="login-username"
                    type="text"
                    className="text-input"
                    placeholder="e.g. rohit_cse or rohit@anurag.edu.in"
                    value={loginForm.usernameOrEmail}
                    onChange={(e) => setLoginForm({ ...loginForm, usernameOrEmail: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="login-password" className="field-label">
                    Password <span className="req-dot">*</span>
                  </label>
                  <div className="password-input-wrapper">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      className="text-input"
                      placeholder="Enter your password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      id="toggle-login-password-btn"
                      className="btn-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? '👁️' : '🔒'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-text-switch"
                  onClick={() => { setAuthError(''); setAuthModal('register'); }}
                >
                  Need an account? Register here →
                </button>
                <button
                  type="submit"
                  id="submit-login-btn"
                  className="btn-primary"
                  disabled={authLoading}
                >
                  {authLoading ? 'Signing In...' : 'Sign In →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {authModal === 'register' && (
        <div className="modal-backdrop" onClick={() => setAuthModal(null)}>
          <div className="modal-card modal-auth-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-tag">New Registration</span>
                <h3 className="modal-title">Create FeedbackFlow Account</h3>
                <p className="modal-subtitle">Join the Anurag University continuous feedback platform</p>
              </div>
              <button id="close-register-modal-btn" className="modal-close-btn" onClick={() => setAuthModal(null)}>✕</button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="auth-form" noValidate>
              <div className="modal-body-scroll">
                {authError && (
                  <div className="error-banner" role="alert">
                    <span className="error-icon">⚠️</span>
                    <span>{authError}</span>
                  </div>
                )}

                <div className="form-grid-2col">
                  <div className="form-group">
                    <label htmlFor="reg-fullname" className="field-label">
                      Full Name <span className="req-dot">*</span>
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      className="text-input"
                      placeholder="e.g. K. Rohit"
                      value={registerForm.fullName}
                      onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-role" className="field-label">
                      Account Role <span className="req-dot">*</span>
                    </label>
                    <select
                      id="reg-role"
                      className="select-input"
                      value={registerForm.role}
                      onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                    >
                      <option value="STUDENT">Student</option>
                      <option value="TEACHER">Faculty / Teacher</option>
                      <option value="ADMIN">Department Administrator</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-username" className="field-label">
                      Username <span className="req-dot">*</span>
                    </label>
                    <input
                      id="reg-username"
                      type="text"
                      className="text-input"
                      placeholder="e.g. rohit_cse"
                      value={registerForm.username}
                      onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-email" className="field-label">
                      Email Address <span className="req-dot">*</span>
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      className="text-input"
                      placeholder="e.g. rohit@anurag.edu.in"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group span-2">
                    <label htmlFor="reg-dept" className="field-label">
                      Department / School
                    </label>
                    <select
                      id="reg-dept"
                      className="select-input"
                      value={registerForm.department}
                      onChange={(e) => setRegisterForm({ ...registerForm, department: e.target.value })}
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group span-2">
                    <label htmlFor="reg-password" className="field-label">
                      Password (min 6 characters) <span className="req-dot">*</span>
                    </label>
                    <div className="password-input-wrapper">
                      <input
                        id="reg-password"
                        type={showPassword ? 'text' : 'password'}
                        className="text-input"
                        placeholder="Create a strong password"
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        id="toggle-register-password-btn"
                        className="btn-password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? '👁️' : '🔒'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-text-switch"
                  onClick={() => { setAuthError(''); setAuthModal('login'); }}
                >
                  Already registered? Sign In →
                </button>
                <button
                  type="submit"
                  id="submit-register-btn"
                  className="btn-primary"
                  disabled={authLoading}
                >
                  {authLoading ? 'Registering...' : 'Complete Registration →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* University Footer */}
      <footer className="campus-footer">
        <div className="container footer-content">
          <div className="footer-left">
            <strong>FeedbackFlow — Anurag University Edition</strong>
            <p>Student Course & Faculty Feedback System • Hyderabad, Telangana, India</p>
          </div>
          <div className="footer-right">
            <span>MySQL Persistence Active • Spring Boot REST Backend • React 18</span>
          </div>
        </div>
      </footer>
    </div>
  )
}