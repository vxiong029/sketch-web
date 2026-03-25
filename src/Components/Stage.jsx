import { useState } from 'react'
import Toolbar from './Toolbar'
import Canvas from './Canvas'
import './Stage.css'

function Stage() {
  const [color, setColor] = useState('#000000');
  const [brushWidth, setBrushWidth] = useState(5);
  const [drawingMode, setDrawingMode] = useState('draw');

  console.log('drawing mode:', drawingMode);
  return (
    <>
      <aside>
        <h1>Sketch</h1>
        <Toolbar 
          color={color} 
          setColor={setColor} 
          brushWidth={brushWidth} 
          setBrushWidth={setBrushWidth}  
          setDrawingMode={setDrawingMode} 
        />
      </aside>
      <Canvas 
        color={color} 
        brushWidth={brushWidth} 
        drawingMode={drawingMode} 
      />
    </>
  )
}

export default Stage
