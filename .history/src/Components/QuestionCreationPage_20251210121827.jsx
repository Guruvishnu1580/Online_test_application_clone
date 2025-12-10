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

        {/* Question Section */}
        <div className="question-section">
          <div className="question-label">Question Text</div>
          <textarea
            className="question-textarea"
            placeholder="Enter the question here..."
          ></textarea>
          <div className="question-label">Options</div>
          {/* Options Table */}
          <div className="options-table-wrapper">
            <table className="options-table">
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>
                    <input type="text" placeholder="Option A" />
                  </td>
                  <td>
                    <select className="status-select">
                      <option value="incorrect">Incorrect</option>
                      <option value="correct">Correct</option>
                    </select>
                  </td>
                  <td>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <input type="text" placeholder="Option B" />
                  </td>
                  <td>
                    <select className="status-select">
                      <option value="incorrect">Incorrect</option>
                      <option value="correct">Correct</option>
                    </select>
                  </td>
                  <td>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <input type="text" placeholder="Option C" />
                  </td>
                  <td>
                    <select className="status-select">
                      <option value="incorrect">Incorrect</option>
                      <option value="correct">Correct</option>
                    </select>
                  </td>
                  <td>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>

                <tr>
                  <td>
                    <input type="text" placeholder="Option D" />
                  </td>
                  <td>
                    <select className="status-select">
                      <option value="incorrect">Incorrect</option>
                      <option value="correct">Correct</option>
                    </select>
                  </td>
                  <td>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Buttons */}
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
