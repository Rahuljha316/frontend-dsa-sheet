import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = ({setIsLogged}) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] =useState('')
    const navigate = useNavigate()
    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('')
        try{
            console.log('test')
            const BASE_APP = import.meta.env.VITE_BASE_URL;
            console.log('test6')

            const response = await axios.post(`${BASE_APP}/auth/login`,{
                email:email,
                password:password
            })
            localStorage.setItem("token", response.data.token);
            console.log(response)
            setIsLogged(true)
            navigate('/profile')
        }catch(err){
            if (err.response) {
    
                setError(err.response.data.message);
            } else {
                
                setError("Server error. Try again later.");
            }
        }
    }
    
  return (
    <div className='login-form'>
        <h1>Login Form</h1>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleSubmit} className='login-element'>
            <input name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /> 
            <input name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /> 
            <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login