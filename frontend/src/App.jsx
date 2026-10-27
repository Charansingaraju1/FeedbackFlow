import React, { useState, useEffect, useCallback } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/feedback'

const RATING_LABELS = {
  1: '1 Star — Poor',
  2: '2 Stars — Fair',
  3: '3 Stars — Good',
  4: '4 Stars — Very Good',
  5: '5 Stars — Excellent'
}

export default function App() {
  // Feedback form state
  const [studentName, setStudentName] = useState('')
  const [courseName, setCourseName] = useState('')
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [activeFilter, setActiveFilter] = useState('ALL') // 'ALL' or 1..5

  // Data from backend
  const [feedbackList, setFeedbackList] = useState([])
  const [stats, setStats] = useState({ totalFeedback: 0, averageRating: 0.0 })

  // Fetch statistics from backend
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`)
      if (!response.ok) {
        throw new Error(`Failed to load stats: ${response.status}`)
      }
      const data = await response.json()
      setStats({
        totalFeedback: data.totalFeedback ?? 0,
        averageRating: data.averageRating ?? 0.0
      })
    } catch (err) {
      console.error('Error fetching statistics:', err)
    }
  }, [])

  // Fetch feedback list from backend (with optional rating filter)
  const fetchFeedback = useCallback(async (filterValue = activeFilter) => {
    setIsLoading(true)
    try {
      let url = API_BASE_URL
      if (filterValue !== 'ALL') {
        url += `?rating=${filterValue}`
      }
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Failed to load feedback: ${response.statusText}`)
      }
      const data = await response.json()
      setFeedbackList(data)
    } catch (err) {
      console.error('Error fetching feedback list:', err)
      setErrorMessage(`Cannot connect to backend server at ${API_BASE_URL}. Ensure Spring Boot is running on port 8080.`)
    } finally {
      setIsLoading(false)
    }
  }, [activeFilter])

  // Initial load
  useEffect(() => {
    fetchStats()
    fetchFeedback('ALL')
  }, [fetchStats])

  // Handle filter button click
  const handleFilterChange = (filterVal) => {
    setActiveFilter(filterVal)
    fetchFeedback(filterVal)
  }

  // Handle Form Reset
  const handleReset = () => {
    setStudentName('')
    setCourseName('')
    setRating(5)
    setHoverRating(0)
    setComment('')
    setSuccessMessage('')
    setErrorMessage('')
  }

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Frontend validation
    if (!studentName.trim()) {
      setErrorMessage('Student Name is required.')
      return
    }
    if (!courseName.trim()) {
      setErrorMessage('Course Name is required.')
      return
    }
    if (!rating || rating < 1 || rating > 5 || !Number.isInteger(Number(rating))) {
      setErrorMessage('Please select a valid whole-number rating from 1 to 5.')
      return
    }
    if (!comment.trim()) {
      setErrorMessage('Comment is required.')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    const payload = {
      studentName: studentName.trim(),
      courseName: courseName.trim(),
      rating: parseInt(rating, 10),
      comment: comment.trim()
    }

    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const msg = errorData.message || (errorData.errors ? Object.values(errorData.errors).join(', ') : 'Failed to submit feedback')
        throw new Error(msg)
      }

      const savedRecord = await response.json()
      setSuccessMessage(`Thank you, ${savedRecord.studentName}! Your feedback for "${savedRecord.courseName}" has been successfully saved.`)

      // Clear the form on success
      setStudentName('')
      setCourseName('')
      setRating(5)
      setHoverRating(0)
      setComment('')

      // Refresh feedback list and statistics
      await fetchStats()
      await fetchFeedback(activeFilter)
    } catch (err) {
      setErrorMessage(err.message || 'Network error: could not submit feedback. Please check backend connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Helper to format date
  const formatDate = (isoString) => {
    if (!isoString) return ''
    try {
      const date = new Date(isoString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return isoString
    }
  }

  // Render stars
  const renderStars = (score) => {
    return [1, 2, 3, 4, 5].map((s) => (
      <span key={s} style={{ color: s <= score ? 'var(--star-gold)' : 'var(--star-empty)' }}>
        ★
      </span>
    ))
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo-badge">
          <span>🎓</span> Student Experience Platform
        </div>
        <h1 className="app-title">
          Feedback<span>Flow</span>
        </h1>
        <p className="app-subtitle">
          Share your learning experience and help improve every course.
        </p>
      </header>

      {/* Statistics Section */}
      <section className="stats-grid" aria-label="Statistics Overview">
        <div className="stat-card" id="stat-total-card">
          <div className="stat-icon-wrapper">📋</div>
          <div className="stat-content">
            <span className="stat-label">Total Feedback</span>
            <div className="stat-value" id="stat-total-count">
              {stats.totalFeedback}
            </div>
          </div>
        </div>

        <div className="stat-card" id="stat-avg-card">
          <div className="stat-icon-wrapper">⭐</div>
          <div className="stat-content">
            <span className="stat-label">Average Rating</span>
            <div className="stat-value" id="stat-average-rating">
              {Number(stats.averageRating).toFixed(1)}
              <span className="stat-max">/ 5.0</span>
            </div>
            <div className="stat-stars">
              {renderStars(Math.round(stats.averageRating))}
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <main className="main-layout">
        {/* Left Column: Feedback Form */}
        <section className="panel-card" aria-labelledby="form-heading">
          <div className="panel-header">
            <div>
              <h2 id="form-heading" className="panel-title">Submit Feedback</h2>
              <p className="panel-desc">Your constructive review helps our faculty grow.</p>
            </div>
          </div>

          {/* Success Alert */}
          {successMessage && (
            <div className="alert alert-success" id="submission-success-alert" role="alert">
              <span>✓</span>
              <div>{successMessage}</div>
              <button
                type="button"
                className="alert-dismiss"
                onClick={() => setSuccessMessage('')}
                aria-label="Dismiss alert"
              >
                ×
              </button>
            </div>
          )}

          {/* Error Alert */}
          {errorMessage && (
            <div className="alert alert-error" id="submission-error-alert" role="alert">
              <span>⚠</span>
              <div>{errorMessage}</div>
              <button
                type="button"
                className="alert-dismiss"
                onClick={() => setErrorMessage('')}
                aria-label="Dismiss alert"
              >
                ×
              </button>
            </div>
          )}

          <form id="feedback-form" onSubmit={handleSubmit} noValidate>
            {/* Student Name */}
            <div className="form-group">
              <label htmlFor="studentName" className="form-label">
                Student Name <span className="required-star">*</span>
              </label>
              <input
                id="studentName"
                name="studentName"
                type="text"
                className="form-input"
                placeholder="e.g. John Doe"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                disabled={isSubmitting}
                required
              />
            </div>

            {/* Course Name */}
            <div className="form-group">
              <label htmlFor="courseName" className="form-label">
                Course Name <span className="required-star">*</span>
              </label>
              <input
                id="courseName"
                name="courseName"
                type="text"
                className="form-input"
                placeholder="e.g. Data Structures & Algorithms"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                disabled={isSubmitting}
                required
              />
            </div>

            {/* Rating Selector */}
            <div className="form-group">
              <label className="form-label">
                Rating (1 to 5) <span className="required-star">*</span>
              </label>
              <div className="star-rating-selector" id="rating-selector">
                {[1, 2, 3, 4, 5].map((starVal) => {
                  const isActive = (hoverRating || rating) >= starVal
                  return (
                    <button
                      key={starVal}
                      type="button"
                      id={`star-${starVal}`}
                      className={`star-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setRating(starVal)}
                      onMouseEnter={() => setHoverRating(starVal)}
                      onMouseLeave={() => setHoverRating(0)}
                      disabled={isSubmitting}
                      aria-label={`${starVal} star rating`}
                    >
                      ★
                    </button>
                  )
                })}
                <span className="rating-text">
                  {RATING_LABELS[hoverRating || rating]}
                </span>
              </div>
            </div>

            {/* Comment */}
            <div className="form-group">
              <label htmlFor="comment" className="form-label">
                Comment <span className="required-star">*</span>
              </label>
              <textarea
                id="comment"
                name="comment"
                className="form-textarea"
                placeholder="Share specific aspects you appreciated or areas for improvement..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                disabled={isSubmitting}
                rows={4}
                required
              />
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button
                type="submit"
                id="submit-feedback-btn"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner" /> Submitting...
                  </>
                ) : (
                  'Submit Feedback'
                )}
              </button>
              <button
                type="button"
                id="reset-form-btn"
                className="btn btn-secondary"
                onClick={handleReset}
                disabled={isSubmitting}
              >
                Reset Form
              </button>
            </div>
          </form>
        </section>

        {/* Right Column: Feedback List & Filter */}
        <section className="panel-card" aria-labelledby="feed-heading">
          <div className="panel-header">
            <div>
              <h2 id="feed-heading" className="panel-title">Feedback & Reviews</h2>
              <p className="panel-desc">
                {activeFilter === 'ALL'
                  ? 'Showing all student submissions'
                  : `Filtered by ${activeFilter} Star rating`}
              </p>
            </div>
          </div>

          {/* Rating Filter Buttons */}
          <div className="filter-bar" role="group" aria-label="Filter feedback by rating">
            <button
              type="button"
              id="filter-all"
              className={`filter-btn ${activeFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => handleFilterChange('ALL')}
            >
              All Ratings
            </button>
            {[5, 4, 3, 2, 1].map((r) => (
              <button
                key={r}
                type="button"
                id={`filter-${r}-star`}
                className={`filter-btn ${activeFilter === r ? 'active' : ''}`}
                onClick={() => handleFilterChange(r)}
              >
                {r} ★
              </button>
            ))}

            <button
              type="button"
              id="refresh-feed-btn"
              className="refresh-btn"
              onClick={() => {
                fetchStats()
                fetchFeedback(activeFilter)
              }}
              title="Reload feedback"
            >
              🔄 Refresh
            </button>
          </div>

          {/* Feedback Items or Empty State */}
          {isLoading ? (
            <div className="empty-state">
              <div className="spinner" style={{ width: 28, height: 28, borderColor: 'var(--primary)', borderTopColor: 'transparent', margin: '0 auto 1rem' }} />
              <p className="empty-title">Loading feedback...</p>
            </div>
          ) : feedbackList.length === 0 ? (
            <div className="empty-state" id="empty-feedback-state">
              <div className="empty-icon">💬</div>
              <h3 className="empty-title">No feedback available</h3>
              <p className="empty-desc">
                {activeFilter === 'ALL'
                  ? 'Be the first to share your learning experience using the form!'
                  : `No feedback submitted with a ${activeFilter}-star rating yet.`}
              </p>
            </div>
          ) : (
            <div className="feedback-list" id="feedback-cards-container">
              {feedbackList.map((item) => (
                <article key={item.id} className="feedback-card" id={`feedback-item-${item.id}`}>
                  <div className="feedback-card-header">
                    <span className="course-badge">{item.courseName}</span>
                    <div className="rating-badge">
                      <span className="stars-row">
                        {renderStars(item.rating)}
                      </span>
                      <span className="rating-score">{item.rating}/5</span>
                    </div>
                  </div>

                  <p className="feedback-comment">{item.comment}</p>

                  <div className="feedback-card-footer">
                    <div className="student-info">
                      <span className="student-avatar">
                        {item.studentName ? item.studentName.charAt(0).toUpperCase() : 'S'}
                      </span>
                      <span>{item.studentName}</span>
                    </div>
                    <time className="submission-time" dateTime={item.createdAt}>
                      {formatDate(item.createdAt)}
                    </time>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
