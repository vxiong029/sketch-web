import { useRef, useState, useEffect } from 'react'
import { useStore } from './store'

const Canvas = () => {
  const { color, lineWidth, toolMode } = useStore();

  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const currentAction = useRef(null);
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
  }, [])

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = lineWidth;
    }
  }, [color, lineWidth]);

  useEffect(() => {
    renderScene();
  }, [elements])

  const getCoordinates = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  }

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
  }

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);

    if (toolMode === 'draw') {
      currentAction.current = {
        type: 'draw',
        points: [{ x, y }],
      };
    } else if (toolMode === 'line') {
      currentAction.current = {
        type: 'line',
        x1: x,
        y1: y,
        x2: x,
        y2: y,
      };
    } 

    setIsDrawing(true);
  }

  const finishDrawing = (e) => {
    if (!isDrawing || !currentAction.current) return;
    // const { x, y } = getCoordinates(e);
    const action = currentAction.current;

    if (toolMode === 'draw') {
      // const points = [...currentAction.current.points, { x, y }];

      if (action.points.length < 2) {
        resetAction();
        return;
      }
      
      setElements((prev) => [
        ...prev,
        {
          ...action,
          points: [...action.points],
          color,
          lineWidth,
        },
      ]);
    } else if (toolMode === 'line') {
      setElements((prev) => [
        ...prev,
        {
          ...action,
          color,
          lineWidth,
        },
      ]);
    }
  
    resetAction();
  }

  const draw = (e) => {
    if (!isDrawing || !currentAction.current) return;

    const { x, y } = getCoordinates(e);
    const action = currentAction.current;

    if (toolMode === 'draw') {    
      action.points.push({ x, y });

      const previewElement = {
        type: 'draw',
        points: [...action.points],
        color,
        lineWidth,
      };
      
      renderScene(previewElement);
    } else if (toolMode === 'line') {
      action.x2 = x;
      action.y2 = y;
      
      const previewElement = {
        type: 'line',
        x1: action.x1,
        y1: action.y1,
        x2: x,
        y2: y,
        color,
        lineWidth,
      };

      renderScene(previewElement);
    }
  }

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
  }

  function drawLine(ctx, element) {
    ctx.beginPath();
    ctx.moveTo(element.x1, element.y1);
    ctx.lineTo(element.x2, element.y2);
    ctx.stroke();
  }

  function resetAction() {
    currentAction.current = null;
    setIsDrawing(false);
  }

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