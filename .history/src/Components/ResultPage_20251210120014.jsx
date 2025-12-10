import React from 'react'
import './ResultPage.css'

const ResultPage = () => {
  const total = 20
  const correct = 15
  const incorrect = 5
  const score = 75
  const isPass = score >= 40

  return (
    <div className="result-page-wrapper">
      <div className="result-card">
        <h1>Test Results</h1>
        <p className="result-subtitle">Candidate Performance Summary</p>

        <div className="result-box">
          <div className="result-stat">
            <span>Total Questions</span>
            <span>{total}</span>
          </div>
          <div className="result-stat">
            <span>Correct Answers</span>
            <span>{correct}</span>
          </div>
          <div className="result-stat">
            <span>Incorrect Answers</span>
            <span>{incorrect}</span>
          </div>

          <div className="result-score">Score: {score}%</div>

          <div className={`result-badge ${isPass ? 'result-pass' : 'result-fail'}`}>
            {isPass ? 'PASSED' : 'FAILED'}
          </div>
        </div>

        <div className="result-actions">
          <button className="result-btn result-btn-primary">Download Report</button>
          <button className="result-btn result-btn-secondary">Back to Dashboard</button>
        </div>
      </div>
    </div>
  )
}

export default ResultPage
