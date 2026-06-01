import React from 'react';

// Map of shape types to their SVG representations
const ShapeSVG = ({ type }) => {
  switch (type) {
    case 'circle':
      return (
        <svg viewBox="0 0 100 100" className="shape-svg">
          <circle cx="50" cy="50" r="40" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="5" />
        </svg>
      );
    case 'hexagon':
      return (
        <svg viewBox="0 0 100 100" className="shape-svg">
          <polygon points="50,5 90,28 90,72 50,95 10,72 10,28" fill="#a855f7" stroke="#7e22ce" strokeWidth="5" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 100 100" className="shape-svg">
          <rect x="12" y="12" width="76" height="76" rx="6" fill="#d3227b" stroke="#af0b70" strokeWidth="5" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 100 100" className="shape-svg">
          <polygon points="50,12 90,82 10,82" fill="#f59e0b" stroke="#b45309" strokeWidth="5" />
        </svg>
      );
    default:
      return null;
  }
};

// Shape component representing a single draggable shape card
export default function Shape({ id, name, type, onDragStart }) {
  return (
    <div
      className="shape-wrapper"
      draggable
      onDragStart={(e) => onDragStart(e, id)}
      title={`${name}`}
    >
      <ShapeSVG type={type} />
      <span className="shape-label">{name}</span>
    </div>
  );
}
