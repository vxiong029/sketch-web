import { useRef, useState, useEffect } from 'react'

const Canvas = ({ color, brushWidth, drawingMode }) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;

    const scale = window.devicePixelRatio;

    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const context = canvas.getContext('2d');
    context.scale(scale, scale);
    context.lineCap = 'round';

    contextRef.current = context;
  }, []);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = brushWidth;
    }
  }, [color, brushWidth]);

  const getCoordinates = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  };

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);

    if (drawingMode === 'draw') {
      console.log('drawing');
    } else if (drawingMode === 'line') {
      console.log('line drawing');
    } else if (drawingMode === 'rectangle') {
      console.log('rectangle drawing');
    } else if (drawingMode === 'ellipse') {
      console.log('ellipse drawing');
    } else if (drawingMode === 'text') {
      console.log('text drawing');
    }
    // contextRef.current.beginPath();
    // contextRef.current.moveTo(x, y);

    // setIsDrawing(true);
  };

  const finishDrawing = () => {
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const { x, y } = getCoordinates(e);

    // contextRef.current.lineTo(x, y);
    // contextRef.current.stroke();
  };

  return (
    <canvas
      id="canvas"
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseUp={finishDrawing}
      onMouseLeave={finishDrawing}
      onMouseMove={draw}
    />
  );
};

export default Canvas;