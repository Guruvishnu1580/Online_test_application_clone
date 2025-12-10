import React from 'react'

const QuestionCreationPage = () => {
  return (
    <div>
            <h1>Question Creation Page</h1>
        <div>
            <input type="text" placeholder='Add or Edit the Questions' />
            <select name="" id="">Filter
                <option value="">All</option>
                <option value="">MCQ</option>
                <option value="">Descriptive</option>
                <option value="">Coding</option>
            </select>
        </div>
        <div>
            <button>Add Question</button>
            <button>Save Question</button>            
        </div>
    </div>
  )
}

export default QuestionCreationPage