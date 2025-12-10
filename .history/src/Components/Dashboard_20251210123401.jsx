import React from 'react'
import { Power } from 'lucide-react'
import '../App.css'

const Dashboard = () => {
  return (
    <div className="AppLayout">
      
      {/* Sidebar */}
      <aside className="SidebarMenu">
        <ul>
          <li>User Management</li>
          <li>New Candidates</li>
          <li>Questions</li>
          <li>Results</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="MainContent">
        
        {/* Top Bar */}
        <div className="TopDiv">
          <button><Power size={28} strokeWidth={2.2} /></button>
          <button>Notifications</button>
        </div>

        {/* Summary Cards */}
        <div className="SummaryCards">
          <div className="Card">
            <h3>Active Candidates</h3>
            <p>150</p>
            <p>126</p>
          </div>
        </div>

      </main>
    </div>
  )
}

export default Dashboard
