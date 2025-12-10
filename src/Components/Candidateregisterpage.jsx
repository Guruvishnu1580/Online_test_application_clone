import React from 'react'
import '../App.css';
const Candidateregisterpage = () => {
  return (
    <div className='form'>
      <h1>Register New Candidate</h1>

      <input type="text"  placeholder='Full Name'/>
      <input type="text"  placeholder='Email' />
      <input type="number"  placeholder='Phone Number' />
      <input type="text" placeholder='Job Role' />
      <input type="text" placeholder='Create the Password' />
      <button>Submit</button>
    </div>
  )
}

export default Candidateregisterpage
