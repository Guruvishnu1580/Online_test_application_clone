import React from 'react'
import './QuestionPage.css'

const QuestionPage = () => {
  return (
    <div className="question-page-wrapper">
      <div className="question-page-card">
        <h1 className="question-page-title">Question Page</h1>

        {/* Question 1 */}
        <div className="question-block">
          <div className="question-header">
            <h3>Question No 1/20 :</h3>
            <h6 className="question-timer">Time Remaining : 34:45 sec</h6>
          </div>

          <p className="question-text">What is the capital of France?</p>

          <div className="option">
            <input type="radio" name="q1" />
            <label>Berlin</label>
          </div>
          <div className="option">
            <input type="radio" name="q1" />
            <label>Madrid</label>
          </d iv>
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
          <div className="question-header">
            <h3>Question No 2/20 :</h3>
          </div>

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
          <div className="question-header">
            <h3>Question No 3/20 :</h3>
          </div>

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
      </div>
    </div>
  )
}

export default QuestionPage
