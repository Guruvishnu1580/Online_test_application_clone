import React from 'react'

const Dashboard = () => {
  return (
    <div>
        <div>
            <div className='TopDiv'>
                <button>Logout</button>
                <button>Notifications</button>
            </div>
            <div className='SummaryCards'>
                <div className='Card'>
                    <h3>Active Candidates</h3>
                    <p>150</p>
                    <p>126</p>
                 </div>   
            </div>
            <div className='SidebarMenu'>
                <ul>
                    <li>User Management</li>
                    <li>New Candidates</li>
                    <li>Questions</li>
                    <li>Results</li>
                </ul>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Dashboard


// Top navigation bar:  

// Logout (Common for all the pages after the hr logins) 

// Notifications icon (Common for all the pages after the hr logins) 

// Summary cards: 

  

// Active Candidates 

// Tests Completed 

// Total Candidates 
 

// Sidebar menu: 

// User Management 

// New Candidates 

// Questions 

// Results (All the results are stored here ) 