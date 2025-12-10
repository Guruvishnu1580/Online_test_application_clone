import React from 'react'
import './QuestionCreationPage.css'

const QuestionCreationPage = () => {
  return (
    <div className="question-create-wrapper">
      <div className="question-create-card">

        <h1 className="question-create-title">Question Creation Page</h1>

        {/* Search & Filter */}
        <div className="question-create-topbar">
          <input type="text" placeholder="Search or edit questions..." />
          <select>
            <option value="">All Types</option>
            <option value="mcq">MCQ</option>
            <option value="descriptive">Descriptive</option>
            <option value="coding">Coding</option>
          </select>
        </div>

        {/* Question Form */}
        <div className="question-section">
          <div className="question-label">Question Text</div>
          <textarea
            className="question-textarea"
            placeholder="Enter the question here..."
          ></textarea>

          <div className="options-grid">
            <input className="question-input" type="text" placeholder="Option A" />
            <input className="question-input" type="text" placeholder="Option B" />
            <input className="question-input" type="text" placeholder="Option C" />
            <input className="question-input" type="text" placeholder="Option D" />
          </div>

          <input
            className="question-input correct-answer"
            type="text"
            placeholder="Correct Answer"
          />
        </div>

        {/* Action Buttons */}
        <div className="question-actions">
          <button className="question-btn question-btn-secondary">
            Add Question
          </button>
          <button className="question-btn question-btn-primary">
            Save Question
          </button>
        </div>

      </div>
    </div>
  )
}

export default QuestionCreationPage
