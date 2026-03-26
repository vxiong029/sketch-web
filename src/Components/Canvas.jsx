import { useRef, useState, useEffect } from 'react'

const Canvas = ({ color, brushWidth, toolMode }) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const lastPoint = useRef(null);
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

    if (toolMode === 'draw') {
      contextRef.current.beginPath();
      contextRef.current.moveTo(x, y);
      lastPoint.current = { x, y };
    } else if (toolMode === 'line') {

      contextRef.current.beginPath();
      lastPoint.current = { x: e.clientX, y: e.clientY };
    } else if (toolMode === 'rectangle') {
      console.log('rectangle drawing');
    } else if (toolMode === 'ellipse') {
      console.log('ellipse drawing');
    } else if (toolMode === 'text') {
      console.log('text drawing');
    }
    

    setIsDrawing(true);
  };

  const finishDrawing = () => {
    contextRef.current.closePath();
    setIsDrawing(false);
    lastPoint.current = null;
  };

  const draw = (e) => {
    if (!isDrawing) return;

    if (toolMode === 'draw') {
      const { x, y } = getCoordinates(e);
      const last = lastPoint.current;
      // midpoint between last and current
      const midX = (last.x + x) / 2;
      const midY = (last.y + y) / 2;

      contextRef.current.quadraticCurveTo(last.x, last.y, midX, midY);
      contextRef.current.stroke();

      lastPoint.current = { x, y };
    } else if (toolMode === 'line') {
      contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      contextRef.current.drawImage(canvasRef.current, 0, 0);

      contextRef.current.beginPath();
      contextRef.current.moveTo(lastPoint.current.x, lastPoint.current.y);
      contextRef.current.lineTo(e.clientX, e.clientY);
      contextRef.current.stroke();
    }
    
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