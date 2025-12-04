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
      <Link to="/topics">Topics</Link>
      <Link to="/progress">Progress</Link>
      <Link to="/profile">Profile</Link>
      <button onClick={handleLogout} >Logout</button>
    </nav>
  )
}

export default Navbar