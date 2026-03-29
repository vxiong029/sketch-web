import { useState } from 'react'
import { useStore } from './utilities/store';
import Toolbar from './Toolbar'
import Canvas from './Canvas'
import './Stage.css'

function Stage() {
  // const [color, setColor] = useState('#000000');
  // const [lineWidth, setLineWidth] = useState(5);
  // const [toolMode, setToolMode] = useState('draw');
  const { color, setColor, lineWidth, setLineWidth, toolMode, setToolMode } = useStore();
  return (
    <>
      <aside>
        <h1>Sketch</h1>
        <h4>tools</h4>
        <Toolbar 
          color={color} 
          setColor={setColor} 
          lineWidth={lineWidth} 
          setLineWidth={setLineWidth}  
          setToolMode={setToolMode} 
        />
      </aside>
      <Canvas 
        color={color} 
        lineWidth={lineWidth} 
        toolMode={toolMode} 
      />
    </>
  )
}

export default Stage
