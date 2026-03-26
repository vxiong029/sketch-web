import { useRef, useState, useEffect } from 'react'
import { useStore } from './store'

const Canvas = () => {
  const { color, lineWidth, toolMode } = useStore();

  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const lastPoint = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [elements, setElements] = useState([]);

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
      contextRef.current.lineWidth = lineWidth;
    }

    // redrawCanvas();
  }, [color, lineWidth]);

  useEffect(() => {
    redrawCanvas();
  }, [elements]);

  const getCoordinates = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  };

  function redrawCanvas() {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ctx.strokeStyle = color;
    // ctx.lineWidth = lineWidth;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    elements.forEach((el) => {
      if (el.type === 'line') {
        ctx.beginPath();
        ctx.moveTo(el.x1, el.y1);
        ctx.lineTo(el.x2, el.y2);
        ctx.stroke();
      }

      if (el.type === 'draw') {
        // ctx.beginPath();
        // ctx.moveTo(el.x1, el.y1);
        // ctx.lineTo(el.x2, el.y2);
        // ctx.stroke();
      }
    });
  }

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {
      contextRef.current.beginPath();
      contextRef.current.moveTo(x, y);
      lastPoint.current = { x, y };
    } else if (toolMode === 'line') {
      contextRef.current.beginPath();
      lastPoint.current = { x, y };
    } 

    setIsDrawing(true);
  };

  const finishDrawing = (e) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    const start = lastPoint.current;

    if (!start) return; 

    if (toolMode === 'draw') {
      setElements((prev) => [
        ...prev,
        {
          type: 'draw',
          x1: start.x,
          y1: start.y,
          x2: x,
          y2: y,
        },
      ]);
    } else if (toolMode === 'line') {
      setElements((prev) => [
        ...prev,
        {
          type: 'line',
          x1: start.x,
          y1: start.y,
          x2: x,
          y2: y,
        },
      ]);
    }
  
    
    contextRef.current.closePath();
    setIsDrawing(false);
    lastPoint.current = null;
  };

  const draw = (e) => {
    if (!isDrawing || !lastPoint.current) return;

    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {
      // midpoint between last and current
      // make drawing smoother by using quadratic curve
      const midX = (lastPoint.current.x + x) / 2;
      const midY = (lastPoint.current.y + y) / 2;

      contextRef.current.quadraticCurveTo(lastPoint.current.x, lastPoint.current.y, midX, midY);
      contextRef.current.stroke();

      lastPoint.current = { x, y };
    } else if (toolMode === 'line') {
      redrawCanvas();

      contextRef.current.beginPath();
      contextRef.current.moveTo(lastPoint.current.x, lastPoint.current.y);
      contextRef.current.lineTo(x, y);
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