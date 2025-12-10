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
  )
}

export default Dashboard

 
// Results (All the results are stored here ) 