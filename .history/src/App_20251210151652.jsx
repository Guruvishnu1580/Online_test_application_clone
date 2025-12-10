import React from 'react'
import Dashboard from './Components/Dashboard'
import UserManagement from './Components/UserManagement'
import HRpage from './Components/HRpage'
import TestSubmit from './Components/TestSubmit'
import QuestionPage from './Components/QuestionPage'
import CandidateTestPage from './Components/CandidateTestPage'
import ResultPage from './Components/ResultPage'
import QuestionCreationPage from './Components/QuestionCreationPage'
import CandidateList from './Components/CandidateList'
import Candidateregisterpage from './Components/Candidateregisterpage'
import Genaratetestlink from './Components/Genaratetestlink'
import Login from './Components/Login'
import Notification from './Components/Notification'
import Questionlist from './Components/Questionlist.jsdx'
 

const App = () => {
  return (
    <div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is login Page :</h1>
        <Login/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Dashboard Page :</h1>
        <Dashboard />
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is User Management Page :</h1>
        <UserManagement/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is HR Page :</h1>
        <HRpage/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Candidate list Page :</h1>
        <CandidateList/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Candidate Register Page :</h1>
        <Candidateregisterpage/> 
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Generate Test Link Page :</h1>
        <Genaratetestlink/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Candidate Test Page :</h1>
        <CandidateTestPage/>
      </div>
      <div>
        <h1>Question List Page</h1>
        <Questionlist/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Question Creation Page :</h1>
        <QuestionCreationPage/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Result Page :</h1>
        <ResultPage/>
      </div>
      <div>
        <h1>This is the Notification Page</h1>
        <Notification/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Candidate Test Page :</h1>
        <CandidateTestPage/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Question Page :</h1>
        <QuestionPage/>
      </div>
      <div>
        <h1 style={{ textAlign: 'center' }}>This is Test Submit Page :</h1>
        <TestSubmit/>
      </div>
    </div>
  )
}

export default App
