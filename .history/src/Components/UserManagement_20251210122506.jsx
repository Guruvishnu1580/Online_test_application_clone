import React from 'react'
import './user.css'

const UserManagement = () => {
  return (
    <div className="user-management-wrapper">
      <div className="user-management-header">
        <h2>User Management</h2>

        <div className="user-management-controls">
          <button className="create-user-btn">Create User</button>
          <input
            type="text"
            className="user-search-input"
            placeholder="Search users..."
          />
        </div>
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john.doe@example.com</td>
            <td>Admin</td>
            <td><span className="status-active">Active</span></td>
            <td>
              <div className="user-action-buttons">
                <button>Edit</button>
                <button>Activate</button>
                <button>Deactivate</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default UserManagement
