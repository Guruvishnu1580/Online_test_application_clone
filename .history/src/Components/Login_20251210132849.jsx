import React from 'react'
import '../App.css';
const Login = () => {
  return (
    <div className='mainLogincard'>
      <div className='card'>
        <h1>Login Page</h1>
        <input type="email" placeholder='Enter Your Email'/>
        <input type="password" placeholder='Enter Your Password'/>
        <button>Login</button>
    </div>
    </div>
  )
}

export default Login
