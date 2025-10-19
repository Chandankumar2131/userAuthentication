import React from 'react'
import { Route } from 'react-router'
import { Routes } from 'react-router'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Routes>
      <Route path='/login' element={<Login/>} />
       <Route path='/' element={<Login/>} />
      <Route path='/signup' element={<SignUp/>} />
      <Route path="/profile" element={<Profile/>} />
    </Routes>
  )
}
