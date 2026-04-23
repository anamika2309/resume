import React from 'react'
import { Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Resumebuilder from './pages/ResumeBuilder'
import Dashboard from './pages/Dashboard'
import Preview from './pages/Preview'
import Login from './pages/Login'
import Layout from './pages/Layout'
const App = () => {
  return(
    <>
<Routes>
  <Route path= '/' element ={<Home />}/>
  <Route path = 'app' element={<Layout />}>
  <Route index element={<Dashboard />}/>
  <Route path = 'builder/:resumeId' element={<Resumebuilder />}/>
<Route path= 'view/:resumeId' element ={<Preview />}/>
</Route>
<Route path= 'login' element ={<Login />}/>
</Routes>
    </>
  )
}
export default App