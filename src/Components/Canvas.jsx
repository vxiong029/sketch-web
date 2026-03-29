import { useRef, useState, useEffect, use } from 'react'
import { useStore } from './utilities/store'
import './Canvas.css'

// define drawing logic for each tool in one place for better organization and easier maintenance
const tools = {
  draw: {
    start: (x, y) => ({ 
      type: 'draw', 
      points: [{ x, y }] 
    }),
    move: (action, x, y) => ({ 
      ...action, 
      points: [...action.points, { x, y }] 
    }),
    end: (action) => action,
  },
  line: {
    start: (x, y) => ({ 
      type: 'line', 
      x1: x, y1: y, x2: x, y2: y 
    }),
    move: (action, x, y) => ({ 
      ...action, 
      x2: x, 
      y2: y 
    }),
    end: (action) => action,
  },
  rectangle: {
    start: (x, y) => ({ 
      type: 'rectangle', 
      x1: x, y1: y, x2: x, y2: y 
    }),
    move: (action, x, y) => ({ 
      ...action, 
      x2: x, 
      y2: y 
    }),
    end: (action) => action,
  },
  ellipse: {
    start: (x, y) => ({ 
      type: 'ellipse', 
      x1: x, y1: y, x2: x, y2: y 
    }),
    move: (action, x, y) => ({ 
      ...action, 
      x2: x, 
      y2: y 
    }),
    end: (action) => action,
  },
  text: {
    start: (x, y) => ({ type: 'text', x, y }),
    move: (action, x, y) => ({ 
      ...action, 
      x, 
      y 
    }),
    end: (action) => action,
  },
};

const Canvas = () => {
  const { color, lineWidth, toolMode } = useStore();

  const baseCanvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const frameRef = useRef(null);

  const baseContextRef = useRef(null);
  const overlayContextRef = useRef(null);

  const currentAction = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [elements, setElements] = useState([]);

  // initialize canvas size and contexts on mount, and handle high DPI screens by scaling the canvas accordingly
  useEffect(() => {
    const scale = window.devicePixelRatio;

    [baseCanvasRef, overlayCanvasRef].forEach((ref) => {
      const canvas = ref.current; 
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      const context = canvas.getContext('2d');
      context.scale(scale, scale);
      context.lineCap = 'round';

      if(ref === baseCanvasRef) {
        baseContextRef.current = context;
      } else if(ref === overlayCanvasRef) {
        overlayContextRef.current = context;
      }
    });
  }, [])

  useEffect(() => {
    if (overlayContextRef.current) {
      overlayContextRef.current.strokeStyle = color;
      overlayContextRef.current.lineWidth = lineWidth;
    }
  }, [color, lineWidth]);

  useEffect(() => {
    // only save elements to base canvas whenever elements change, not on every mouse move
    const baseCtx = baseContextRef.current;
    const canvas = baseCanvasRef.current;

    clearCanvas(baseCtx, canvas);

    elements.forEach((el) => {
      baseCtx.strokeStyle = el.color;
      baseCtx.lineWidth = el.lineWidth;

      if (el.type === 'draw') freeDraw(baseCtx, el);
      if (el.type === 'line') drawLine(baseCtx, el);
      if (el.type === 'rectangle') drawRectangle(baseCtx, el);
      if (el.type === 'ellipse') drawEllipse(baseCtx, el);
      if (el.type === 'select') drawSelect(baseCtx, el);
    });
  }, [elements]);

  // utility function to get mouse coordinates relative to the canvas, accounting for canvas position and scaling
  const getCoordinates = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  }

  // render a preview of the current action on the overlay canvas for better performance instead of 
  // redrawing all elements on every mouse move
  function renderPreview(action) {
    const canvas = overlayCanvasRef.current;
    const context = overlayContextRef.current;

    clearCanvas(context, canvas);

    if (!action) return;
    context.strokeStyle = action.color;
    context.lineWidth = action.lineWidth;

    if (action.type === 'draw') freeDraw(context, action);
    if (action.type === 'line') drawLine(context, action);
    if (action.type === 'rectangle') drawRectangle(context, action);
    if (action.type === 'ellipse') drawEllipse(context, action);
  }

  // start drawing on mouse down, initialize the current action based on the selected tool
  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);

    currentAction.current = tools[toolMode].start(x, y);

    setIsDrawing(true);
  }

  // finish drawing on mouse up, finalize the current action and add it to the list of elements
  const finishDrawing = () => {
    if (!isDrawing || !currentAction.current) return;
    const action = currentAction.current;

    const finalAction = tools[toolMode].end(action);

    setElements((prev) => [
      ...prev,
      {
        ...finalAction,
        color,
        lineWidth,
      },
    ]);
  
    resetAction();
    clearOverlay();
  }

  // update the current action on mouse move, and render a preview on the overlay canvas for better performance
  const draw = (e) => {
    if (!isDrawing || !currentAction.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const { x, y } = getCoordinates(e);
    const action = currentAction.current;

    currentAction.current = tools[toolMode].move(action, x, y);

    // throttle rendering preview to animation frame for better performance
    frameRef.current = requestAnimationFrame(() => {
      renderPreview(currentAction.current);
    });
  }

  // drawing logic for free draw tool - use quadratic curve to make it smoother
  function freeDraw(context, element) {
    const { points } = element;

    // if only one point, draw a dot
    if (points.length === 1) {
      const p = points[0];
      context.beginPath();
      context.arc(p.x, p.y, context.lineWidth / 2, 0, 2 * Math.PI);
      context.fillStyle = element.color;
      context.fill();
      return;
    }

    if (points.length < 2) return;

    context.beginPath();
    context.moveTo(points[0].x, points[0].y);

    // make drawing smoother by using quadratic curve
    for (let i = 1; i < points.length; i++) {
      const midX = (points[i - 1].x + points[i].x) / 2;
      const midY = (points[i - 1].y + points[i].y) / 2;

      context.quadraticCurveTo(points[i - 1].x, points[i - 1].y, midX, midY);
    }

    context.stroke();
  }

  // drawing logic for line, rectangle, and ellipse tools - calculate dimensions based on start and end points
  function drawLine(context, element) {
    context.beginPath();
    context.moveTo(element.x1, element.y1);
    context.lineTo(element.x2, element.y2);
    context.stroke();
  }

  // for rectangle and ellipse, calculate the top-left corner and width/height based on the 
  // start and end points to allow drawing in any direction
  function drawRectangle(context, element) {
    const x = Math.min(element.x1, element.x2);
    const y = Math.min(element.y1, element.y2);
    const width = Math.abs(element.x2 - element.x1);
    const height = Math.abs(element.y2 - element.y1);

    context.strokeRect(x, y, width, height);
  }

  // ellipse drawing logic - use canvas ellipse method, calculate center and radii based on start and end points
  function drawEllipse(context, element) {
    // TODO: fix ellipse drawing - not matching with mouse position
    context.beginPath();
    const centerX = ((element.x1 + element.x2) / 2) | 0;
    const centerY = ((element.y1 + element.y2) / 2) | 0;
    const radiusX = Math.abs(element.x2 - element.x1) / 2;
    const radiusY = Math.abs(element.y2 - element.y1) / 2;

    context.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
    context.stroke();
  }

  function drawSelect(context, element) {
  
  }

  // reset current action and drawing state after finishing drawing or when mouse 
  // leaves the canvas to prevent stuck drawing state
  function resetAction() {
    currentAction.current = null;
    setIsDrawing(false);
  }

  // clear only the overlay canvas to remove the preview without affecting the saved drawings on the base canvas
  function clearOverlay() {
    const context = overlayContextRef.current;
    const canvas = overlayCanvasRef.current;

    context.clearRect(0, 0, canvas.width, canvas.height);
  }

  // utility function to clear a canvas, used for both clearing the overlay preview and 
  // redrawing the base canvas when elements change
  function clearCanvas(context, canvas) {
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
  }

  return (
    <div className='canvas-wrapper'>
      <canvas
        id="base-canvas"
        ref={baseCanvasRef}
      />
      <canvas
        id="overlay-canvas"
        ref={overlayCanvasRef}
        onMouseDown={startDrawing}
        onMouseUp={finishDrawing}
        onMouseLeave={finishDrawing}
        onMouseMove={draw}
      />
    </div>
  );
};

export default Canvas;