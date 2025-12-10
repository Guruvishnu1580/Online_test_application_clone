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
import { TextAlignCenter } from 'lucide-react'
import Login from './Components/Login'

const App = () => {
  return (
    <div>
      <div>
        <h1 >This is login Page : </h1>
        <Login/>
      </div>
      <div>
        <h1>This is Dashboard Page : </h1>
        <Dashboard />
      </div>
      <div>
        <h1>This is User Management Page : </h1>
        <UserManagement/>
      </div>
       <div>
        <h1>This is HR Page : </h1>
        <HRpage/>
       </div>
       <div>
        <h1>This is Candidate list Page : </h1>
        <CandidateList/>
       </div>
       <div>
        <h1>This is Candidate Register Page : </h1>
      <Candidateregisterpage/> 
       </div>
       <div>
        <h1>This is Generate Test Link Page : </h1>
      <Genaratetestlink/>
       </div>
       <div>
        <h1>This is Candidate Test Page : </h1>
      <CandidateTestPage/>
       </div>
       <div>
        <h1>This is Question Creation Page : </h1>
      <QuestionCreationPage/>
       </div>
        <div>
        <h1>This is Result Page : </h1>
      <ResultPage/>
        </div>
        <div>
        <h1>This is Candidate Test Page : </h1>
      <CandidateTestPage/>
        </div>
        <div>
        <h1>This is Question Page : </h1>
      <QuestionPage/>
        </div>
        <div>
        <h1>This is Test Submit Page : </h1>
      <TestSubmit/>
        </div>
    </div>
  )
}

export default App