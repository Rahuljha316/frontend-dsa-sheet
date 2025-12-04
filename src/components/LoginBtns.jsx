import React, { useState } from 'react'
import Login from './Login'
import Register from './Register'

const LoginBtns = ({isLogged, setIsLogged}) => {
    const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const handleLogin =() =>{
    setShowLogin(true);
    setShowRegister(false)
  }
  const handleRegister =() =>{
    setShowLogin(false);
    setShowRegister(true)
  }
  return (
    <div>

        {!isLogged &&<div>
                <button onClick={handleLogin}>Login</button>
                <button onClick={handleRegister}>Register</button>
              </div>}
            {
              showLogin && !isLogged &&  <Login setIsLogged={setIsLogged} />
            }
            {
              showRegister && !isLogged &&  <Register setIsLogged={setIsLogged} />
            }
    </div>
  )
}

export default LoginBtns