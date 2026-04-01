import { useStore } from './utilities/store';
import Toolbar from './Toolbar'
import Canvas from './Canvas'
import './Stage.css'

function Stage() {
  const { color, setColor, lineWidth, setLineWidth, toolMode, setToolMode } = useStore();
  return (
    <>
      <sidebar>
        <Toolbar 
          color={color} 
          setColor={setColor} 
          lineWidth={lineWidth} 
          setLineWidth={setLineWidth}  
          setToolMode={setToolMode} 
        />
      </sidebar>
      <main>
        <Canvas
          color={color}
          lineWidth={lineWidth}
          toolMode={toolMode}
        />
      </main>
    </>
  )
}

export default Stage
