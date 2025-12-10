import React from 'react'
import '../App.css'

const CandidateTestPage = () => {
  // Mock candidate data – replace later with real data
  const candidate = {
    name: "John Doe",
    email: "john.doe@email.com",
    testName: "Frontend Developer Assessment",
    duration: "45 Minutes",
    totalQuestions: 30
  }

  return (
    <div className="candidate-test-wrapper">
      <div className="candidate-test-card">

        {/* Header */}
        <h1>Test Instructions</h1>
        <p className="subtitle">
          Please read all instructions carefully before starting the test.
        </p>

        {/* Candidate Info */}
        <div className="candidate-info-box">
          <h2>Candidate Details</h2>
          <div className="info-grid">
            <div><strong>Name:</strong> {candidate.name}</div>
            <div><strong>Email:</strong> {candidate.email}</div>
            <div><strong>Test Name:</strong> {candidate.testName}</div>
            <div><strong>Duration:</strong> {candidate.duration}</div>
            <div><strong>Total Questions:</strong> {candidate.totalQuestions}</div>
          </div>
        </div>

        {/* Instructions */}
        <div className="instructions-box">
          <h2>Important Instructions</h2>
          <ul>
            <li>Do not switch tabs or minimize the browser during the test.</li>
            <li>Screen sharing, screen recording, or using multiple monitors is strictly prohibited.</li>
            <li>Copy, paste, right-click, and keyboard shortcuts are disabled.</li>
            <li>Do not use mobile phones or external devices.</li>
            <li>Once the test starts, the timer cannot be paused.</li>
            <li>You must complete the test in one single session.</li>
            <li>Any suspicious activity may lead to automatic test submission.</li>
          </ul>
        </div>

        {/* Start Button */}
        <div className="start-test-btn-wrapper">
          <button className="start-test-btn">
            Start Test
          </button>
        </div>

      </div>
    </div>
  )
}

export default CandidateTestPage
