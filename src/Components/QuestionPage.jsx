import React from 'react'
import '../App.css'

const QuestionPage = () => {
  return (
    <div className="question-page-wrapper">
      <div className="question-page-card">

        {/* Header */}
        <div className="test-header-bar">
          <h1 className="question-page-title">Online Assessment</h1>
          <div className="test-timer">Time Remaining: <span>34:45</span></div>
        </div>

        {/* Question 1 */}
        <div className="question-block">
          <h3 className="question-no">Question 1 of 20</h3>
          <p className="question-text">What is the capital of France?</p>

          <div className="option">
            <input type="radio" name="q1" />
            <label>Berlin</label>
          </div>
          <div className="option">
            <input type="radio" name="q1" />
            <label>Madrid</label>
          </div>
          <div className="option">
            <input type="radio" name="q1" />
            <label>Paris</label>
          </div>
          <div className="option">
            <input type="radio" name="q1" />
            <label>Rome</label>
          </div>
        </div>

        {/* Question 2 */}
        <div className="question-block">
          <h3 className="question-no">Question 2 of 20</h3>
          <p className="question-text">What is HTML?</p>

          <div className="option">
            <input type="radio" name="q2" />
            <label>Hyper Text Markup Language</label>
          </div>
          <div className="option">
            <input type="radio" name="q2" />
            <label>High Text Markup Language</label>
          </div>
          <div className="option">
            <input type="radio" name="q2" />
            <label>Hyper Tabular Markup Language</label>
          </div>
          <div className="option">
            <input type="radio" name="q2" />
            <label>None of these</label>
          </div>
        </div>

        {/* Question 3 */}
        <div className="question-block">
          <h3 className="question-no">Question 3 of 20</h3>
          <p className="question-text">What does CSS stand for?</p>

          <div className="option">
            <input type="radio" name="q3" />
            <label>Creative Style Sheets</label>
          </div>
          <div className="option">
            <input type="radio" name="q3" />
            <label>Cascading Style Sheets</label>
          </div>
          <div className="option">
            <input type="radio" name="q3" />
            <label>Computer Style Sheets</label>
          </div>
          <div className="option">
            <input type="radio" name="q3" />
            <label>Colorful Style Sheets</label>
          </div>
        </div>

        {/* Submit Section */}
        <div className="submit-section">
          <button className="submit-test-btn">Submit Test</button>
        </div>

      </div>
    </div>
  )
}

export default QuestionPage
