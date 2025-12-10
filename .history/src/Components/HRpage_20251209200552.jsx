import React from 'react'
import './HRpage.css'

const HRpage = () => {
  return (
    <div className="hr-page-container">
      <div className="hr-card">
        <h2>HR Management</h2>

        <div className="hr-top-actions">
          <button>Create HR</button>
          <input type="text" placeholder="Search HR..." />
        </div>

        <form className="hr-form">
          <input type="text" placeholder="First Name" />
          <input type="text" placeholder="Last Name" />
          <input type="email" placeholder="Business Email" />
          <input type="password" placeholder="Temporary Password" />

          <select>
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="hr">HR</option>
          </select>

          <label className="hr-checkbox">
            <input type="checkbox" /> Active Status
          </label>

          <div className="hr-buttons">
            <button type="submit">Save</button>
            <button type="reset">Cancel</button>
            <button type="button">Password Reset</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default HRpage
