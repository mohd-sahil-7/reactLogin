import React from 'react'
import Register from './Components/Register'
import {BrowserRouter,Routes, Route } from 'react-router-dom'
import Login from './Components/Login'
import Home from './Components/Home'
function App() {
  return (
      <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Home' element={<Home/>}/>
      </Routes>
  )
}

export default App