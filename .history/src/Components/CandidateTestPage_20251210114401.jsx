import React from 'react'
import './CandidateTestPage.css'

const CandidateTestPage = () => {
  return (
    <div className="candidate-test-wrapper">
      <div className="candidate-test-card">
        <h1>Candidate Test Login</h1>
        <p>Please enter your credentials to start the test.</p>

        <form className="candidate-test-form">
          <label>
            Username:
            <input type="mail" name="Mail" placeholder="Enter Your Email" />
          </label>

          <label>
            Password:
            <input type="password" name="password" placeholder="Enter the given Password" />
          </label>

          <input type="submit" value="Start Test" />
        </form>
      </div>
    </div>
  )
}

export default CandidateTestPage
