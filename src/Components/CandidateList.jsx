import React from 'react'
import '../App.css';

const CandidateList = () => {
  return (
    <div>
        <div className='navbar'>
            <input type="text" placeholder='Search here' /> <button>Search</button>
            <select name="" id="">
                <option value="">Filter</option>
                <option value="">oldest to newest</option>
                <option value="">newest to oldest</option>
            </select>
        </div>
        <div className='navbar2'>
            <h1>Candidate List </h1>
            <button>Create New Candidate</button>
        </div>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Test Status</th>  
                    <th>Score</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>

                <tr>
                    <td>John Doe</td>
                    <td>john@gmail.com</td>
                    <td>Completed</td>
                    <td>85%</td>
                    <td>Active</td>
                    <td>
                        <button>Generate test link</button>
                        <button>View Result</button>
                        <button>Reset test</button>
                        <button>Block</button>
                    </td>
                </tr>
            </tbody>        
        </table>
    </div>
  )
}

export default CandidateList
