import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>

    <Routes>
      <Route path="/login" element={<div>Hello, Pedrin!</div>} />
      <Route path="/" element={<div>Hello, World!</div>} />
    </Routes>

    </>
  )
}

export default App
