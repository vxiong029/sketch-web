import { useState } from 'react'
import Toolbar from './Toolbar'
import Canvas from './Canvas'
import './Stage.css'


function Stage() {
  const [color, setColor] = useState('#000000');
  const [brushWidth, setBrushWidth] = useState(5);
  return (
    <>
      <aside>
        <h1>Sketch</h1>
        <Toolbar />
      </aside>
      <Canvas color={color} brushWidth={brushWidth} />
    </>
  )
}

export default Stage
