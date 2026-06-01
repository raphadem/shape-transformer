import React, { useState } from 'react';
import Quadrant from './components/Quadrant.jsx';
import './App.css'

// Association table for quadrants and their target shape types
const QUADRANTS = {
  'top-left': { id: 'top-left', name: 'Top Left', shape: 'circle', label: 'Circle' },
  'top-right': { id: 'top-right', name: 'Top Right', shape: 'hexagon', label: 'Hexagon' },
  'bottom-left': { id: 'bottom-left', name: 'Bottom Left', shape: 'square', label: 'Square' },
  'bottom-right': { id: 'bottom-right', name: 'Bottom Right', shape: 'triangle', label: 'Triangle' },
};

export default function App() {
  // Initialised state with five shapes, all placed in the top-left quadrant as circles
  const [shapes, setShapes] = useState([
    { id: 'shape-1', name: 'Shape 1', type: 'circle', quadrant: 'top-left' },
    { id: 'shape-2', name: 'Shape 2', type: 'circle', quadrant: 'top-left' },
    { id: 'shape-3', name: 'Shape 3', type: 'circle', quadrant: 'top-left' },
    { id: 'shape-4', name: 'Shape 4', type: 'circle', quadrant: 'top-left' },
    { id: 'shape-5', name: 'Shape 5', type: 'circle', quadrant: 'top-left' },
  ]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Drag-and-Drop Shape transformer</h1>
        <p className="app-subtitle">
          Drag shapes between the four quadrants below to watch them transform
        </p>
      </header>

      <main className="quadrant-grid">
        {Object.values(QUADRANTS).map((quad) => {
          const quadrantShapes = shapes.filter((shape) => shape.quadrant === quad.id);

          return (
            <Quadrant
              key={quad.id}
              id={quad.id}
              name={quad.name}
              label={quad.label}
              shapes={quadrantShapes}
            />
          );
        })}
      </main>
    </div>
  );
}

