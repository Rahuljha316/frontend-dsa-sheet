import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = ({setIsLogged}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
    const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); 

    try {
      const BASE_APP = import.meta.env.VITE_BASE_URL;

      const response = await axios.post(`${BASE_APP}/auth/register`, {
        name,
        email,
        password,
      });

      
      localStorage.setItem("token", response.data.token);
      setIsLogged(true)
      navigate('/profile')
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Server error. Try again later.");
      }
    }
  };

  return (
    <div className="login-form">
      <h1>Register</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="login-element">
        <input
          name="name"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
