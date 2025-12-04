import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({setIsLogged}) => {
    const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLogged(false)
    navigate("/");
  };
  return (
    <nav  className='navbar'>
      
      <Link to="/profile">Profile</Link>
      <Link to="/topics">Topics</Link>

      <button onClick={handleLogout} >Logout</button>
    </nav>
  )
}

export default Navbar