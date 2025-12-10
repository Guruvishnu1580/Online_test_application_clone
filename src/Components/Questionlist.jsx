import React from 'react'

const Questionlist = () => {
  return (
    <div className='questionlist'>
        <div className='header1'>
            <input type="text" placeholder='Search here' /> <button>Search</button>
            <select name="" id="">
                <option value="">Filter</option>
                <option value="">oldest to newest</option>
                <option value="">newest to oldest</option>
            </select>
        </div>
        <div className='header2'>
            <h1>Question List </h1>
            <button>Add New Question</button>
        </div>
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Question Preview</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>What is React?</td>
                        <td>Active</td>
                        <td>
                            <button>view/edit</button>
                            <button>Delete</button>
                            <button>Activate</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Questionlist
