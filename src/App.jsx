import React from 'react'
import Login from './components/Login'
import { Routes, Route, Link } from 'react-router-dom'
import Register from './components/Register'
import Home from './components/Home'
import Navigation from './components/Navigation'

function App() {
  return (
    <div>
        
      <Navigation />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App