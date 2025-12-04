
import { BrowserRouter, Link, Route,Routes } from 'react-router-dom'
import './App.css'
import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Navbar from './components/Navbar'
import Profile from './pages/Profile'
import Topics from './pages/Topics'
import LoginBtns from './components/LoginBtns'
import ProtectedRoute from './components/ProtectedRoutes'

function App() {
  const [isLogged, setIsLogged] = useState(!!localStorage.getItem('token'))
  
  return (
    <>
    
      
    <BrowserRouter>
        {isLogged ? <Navbar setIsLogged={setIsLogged} /> : <LoginBtns isLogged={isLogged} setIsLogged={setIsLogged} />

        }
        <Routes>
            <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path='/topics' element={<ProtectedRoute><Topics /></ProtectedRoute>} />
            
        </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
