import { jwtDecode } from 'jwt-decode'
import React from 'react'

const Profile = () => {
    const token = localStorage.getItem('token')
    let user  ={}
    if(token){
        user = jwtDecode(token)
    }
  return (
    <div>
        <h1>Hi {user.name}</h1>
        <div>Email: {user.email}</div>
    </div>
  )
}

export default Profile