import React from 'react'

const HRpage = () => {
  return (
    <div>
        <div>
            <h2>HR Management</h2>
            <button>Create HR</button>
            <input type="text" placeholder="Search HR..." />
            <form style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
                <input type="text" placeholder="First Name" />
                <input type="text" placeholder="Last Name" />
                <input type="email" placeholder="Business Email" />
                <input type="password" placeholder="Temporary Password" />
                
                <select>
                    <option value="">Select Role</option>
                    <option value="admin">Admin</option>
                    <option value="hr">HR</option>
                </select>
                
                <label>
                    <input type="checkbox" /> Active Status
                </label>
                
                <div style={{ display: 'flex', gap: '10px' }}>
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

// UI Components 

// First name input : New HR Name 

// Last name input :New HR Lastname 

// Business email input : New Hr email 

// Password field : (Temporary Password) 

// Role dropdown (Admin / HR) 

// Status toggle switch 

// Save and Cancel buttons 

// Password reset :option Button 