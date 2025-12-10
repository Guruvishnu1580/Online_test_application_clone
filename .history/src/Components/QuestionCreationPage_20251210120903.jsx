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
            <h3>Question Text : </h3>
            <textarea name="" id="" cols="30" rows="10" placeholder='Enter the Question here'></textarea>
            <input type="text" placeholder='option A'/>
            <input type="text" placeholder='option B'/>
            <input type="text" placeholder='option C'/>
            <input type="text" placeholder='option D'/>
            <input type="text" placeholder='Correct Answer'/>
        </div>
        <div>
            <button>Add Question</button>
            <button>Update Question</button>
            <button>Save Question</button>
        </div>
    </div>
  )
}

export default QuestionCreationPage