import React from 'react'
import './user.css'

const UserManagement = () => {
  return (
    <div>
        <div>
            <h2>User Management</h2>
            <button>Create User</button>
            <input type="text" placeholder="Search users..." />
            <table>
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
                                <td>Active</td>
                                <td>
                                    <button>Edit</button>
                                    <button>Activate</button>
                                    <button>Deactivate</button>
                                </td>
                            </tr>
                        </tbody>
            </table>
        </div>
    </div>
  )
}

export default UserManagement





 

// UI Components 

// Table listing: 

// Name : Hr Name 

// Email : Hr emails 

// Role : Admin/HR 

// Status (Active / Inactive) 

// Action buttons (Edit / Activate / Deactivate) 

// “Create User” button 

// Search bar and filters 