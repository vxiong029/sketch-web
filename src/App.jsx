import { useState } from 'react'
import Toolbar from './Toolbar'
import './App.css'

function App() {
  let isPainting = false;
  let startX = 0;
  let startY = 0;
  return (
    <main>
      <aside>
        <h1>Sketch</h1>
        <Toolbar />
      </aside>
      <canvas id='canvas'></canvas>
    </main>
  )
}

export default App
