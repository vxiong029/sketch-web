import { useRef, useState, useEffect } from 'react'

const Canvas = ({ color, brushWidth, onDrawing }) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.scale(2, 2);
    context.lineCap = 'round';
    contextRef.current = context;
  }, []);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = brushWidth;
    }
  }, [color, brushWidth]);

  const startDrawing = ( e ) => {
    // const { clientX, clientY } = e;
    // contextRef.current.beginPath();
    setIsDrawing(true);
    contextRef.current.clientX = e.clientX;
    contextRef.current.clientY = e.clientY;
    console.log('Drawing started', contextRef.current)
  };

  const finishDrawing = () => {
    setIsDrawing(false);
    contextRef.current.stroke();
    contextRef.current.beginPath();
    console.log('Drawing finished')
  };

  const draw = ({ e }) => {
    if (!isDrawing) return;
    const { clientX, clientY } = e;
    contextRef.current.lineTo(clientX, clientY);
    
  };

  return (
    <>
      <canvas 
        id='canvas' 
        width={window.innerWidth} 
        height={window.innerHeight}
        onMouseDown={(e) => startDrawing( e )}
        onMouseUp={finishDrawing}
        // onMouseMove={(e) => draw({ e })}
        ref={canvasRef}
      ></canvas>
    </>
  )
}

export default Canvas
