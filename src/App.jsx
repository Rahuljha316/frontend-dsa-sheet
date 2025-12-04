
import { BrowserRouter, Link, Route,Routes } from 'react-router-dom'
import './App.css'
import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Navbar from './components/Navbar'
import Profile from './pages/Profile'
import Topics from './pages/Topics'
import LoginBtns from './components/LoginBtns'
import Progress from './pages/Progress'

function App() {
  const [isLogged, setIsLogged] = useState(!!localStorage.getItem('token'))
  
  return (
    <>
    
      
    <BrowserRouter>
        {isLogged ? <Navbar setIsLogged={setIsLogged} /> : <LoginBtns isLogged={isLogged} setIsLogged={setIsLogged} />

        }
        <Routes>
            <Route path='/profile' element={<Profile />} />
            <Route path='/topics' element={<Topics />} />
            <Route path='/progress' element={<Progress />} />
        </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
