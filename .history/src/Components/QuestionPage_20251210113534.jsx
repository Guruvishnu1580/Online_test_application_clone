import React from 'react'

const QuestionPage = () => {
    let style = {
        margin: '20px',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        backgroundColor: '#f5f5f5',
        width: '50%',
        textAlign: 'left',
        }
  return (
    <div style={style}>
        <h1>Question Page</h1>
        <div>
            <h3>Question No 1/20 :</h3>
            <p>What is the capital of France?</p>
            <input type="radio"  />
            <label>Berlin</label><br/>
            <input type="radio"  />
            <label>Madrid</label><br/>  
            <input type="radio"  />
            <label>Paris</label><br/>
            <input type="radio"  />
            <label>Rome</label><br/>
        </div>
        <div>
            <h3>Question No 2/20 :</h3>
            <p>  What is the HTML </p>
            <input type="radio"  />
            <label>Hyper Text Markup Language</label><br/>
            <input type="radio"  />
            <label>High Text Markup Language</label><br/>
            <input type="radio"  />
            <label>Hyper Tabular Markup Language</label><br/>
            <input type="radio"  />
            <label>None of these</label><br/>
        </div>
        <div>
            <h3>Question No 3/20 :</h3>
            <p> What does CSS stand for? </p>
            <input type="radio" name='Creative Style Sheets' value={Creative Style Sheets  }  />
            <label>Creative Style Sheets</label><br/>
            <input type="radio"  />
            <label>Cascading Style Sheets</label><br/>
            <input type="radio"  />
            <label>Computer Style Sheets</label><br/>
            <input type="radio"  />
            <label>Colorful Style Sheets</label><br/>
        </div>
    </div>
  )
}

export default QuestionPage