import React from 'react'

const CandidateTestPage = () => {
    let style =  {
        margin: '20px',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        backgroundColor: '#f5f5f5',
        width: '50%',
        textAlign: 'left',
        
        input{
            margin: '10px',
            padding: '5px',
            borderRadius: '3px',
            border: '1px solid #ccc',
            width: '80%',
            
        

        }
    }
  return (
    <div>
        <div style={style}>
            <h1>Candidate Test Login</h1>
            <p>Please enter your credentials to start the test.</p>
            <form>
                <label>
                    Username:
                    <input type="mail" name="Mail" placeholder='Enter Your Email' />
                </label>
                <br />
                <label>
                    Password:
                    <input type="password" name="password" placeholder='Enter the given Password' />
                </label>
                <br />
                <input type="submit" value="Start Test" />
            </form>
        </div>
    </div>
  )
}

export default CandidateTestPage