import { useState } from 'react'
import Stage from './Components/Stage';
import './App.css'

function App() {
  return (
    <div className='sketch-container'>
      <header>
        <h1>Sketch</h1>
      </header>
      <Stage />
    </div>
  )
}

export default App
