import React from 'react'

const TestSubmit = () => {
    let style = {
        textAlign: 'center',
        marginTop: '50px',
        border: '2px solid black',
        padding: '20px',
        borderRadius: '10px',
        backgroundColor: '#f9f9f9'


    }
  return (
    <div>
        <div style={style}>
            <h1>Test Submitted Successfully  </h1>
            <p>Thank you for completing the test. Your responses have been recorded.</p>
        </div>
    </div>
  )
}

export default TestSubmit