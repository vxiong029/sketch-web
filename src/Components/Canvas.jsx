import { useRef, useState, useEffect } from 'react'
import { useStore } from './store'

const Canvas = () => {
  const { color, lineWidth, toolMode } = useStore();

  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const lastPoint = useRef(null);
  const currentStroke = useRef([]);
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

    // trigger a render after canvas is set up
    renderScene();
  }, []);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = lineWidth;
    }
  }, [color, lineWidth]);

  useEffect(() => {
    renderScene();
  }, [elements]);

  const getCoordinates = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  };

  function renderScene(previewElement = null) {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;

    if (!canvas || !ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0); 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    const allElements = previewElement ? [...elements, previewElement] : elements;
    
    allElements.forEach((el) => {
      ctx.strokeStyle = el.color;
      ctx.lineWidth = el.lineWidth;

      if (el.type === 'draw') freeDraw(ctx, el);
      if (el.type === 'line') drawLine(ctx, el);
    });
  };

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {
      currentStroke.current = [];
      currentStroke.current.push({ x, y });
      lastPoint.current = { x, y };
    } else if (toolMode === 'line') {
      lastPoint.current = { x, y };
    } 

    setIsDrawing(true);
  };

  const finishDrawing = (e) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {
      const points = [...currentStroke.current, { x, y }];

      if (currentStroke.current.length < 2) {
        currentStroke.current = [];
        setIsDrawing(false);
        return;
      }
      
      setElements((prev) => [
        ...prev,
        {
          type: 'draw',
          points,
          color,
          lineWidth,
        },
      ]);

      currentStroke.current = [];
    } else if (toolMode === 'line') {
      const start = lastPoint.current;
      if (!start) return; 

      setElements((prev) => [
        ...prev,
        {
          type: 'line',
          x1: start.x,
          y1: start.y,
          x2: x,
          y2: y,
          color,
          lineWidth,
        },
      ]);
    }
  
    setIsDrawing(false);
    lastPoint.current = null;
  };

  const draw = (e) => {
    if (!isDrawing || !lastPoint.current) return;

    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {    
      currentStroke.current.push({ x, y });
      lastPoint.current = { x, y }; 

      const previewElement = {
        type: 'draw',
        points: [...currentStroke.current],
        color,
        lineWidth,
      };
      
      renderScene(previewElement);
    } else if (toolMode === 'line') {
      const previewElement = {
        type: 'line',
        x1: lastPoint.current.x,
        y1: lastPoint.current.y,
        x2: x,
        y2: y,
        color,
        lineWidth,
      };

      renderScene(previewElement);
    }
  };

  function freeDraw(ctx, element) {
    const { points } = element;

    // if only one point, draw a dot
    if (points.length === 1) {
      const p = points[0];
      ctx.beginPath();
      ctx.arc(p.x, p.y, ctx.lineWidth / 2, 0, 2 * Math.PI);
      ctx.fill();
      return;
    }

    if (points.length < 2) return;

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    // make drawing smoother by using quadratic curve
    for (let i = 1; i < points.length; i++) {
      const midX = (points[i - 1].x + points[i].x) / 2;
      const midY = (points[i - 1].y + points[i].y) / 2;

      ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, midX, midY);
    }

    ctx.stroke();
  };

  function drawLine(ctx, element) {
    ctx.beginPath();
    ctx.moveTo(element.x1, element.y1);
    ctx.lineTo(element.x2, element.y2);
    ctx.stroke();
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