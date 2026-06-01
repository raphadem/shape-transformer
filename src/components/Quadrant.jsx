import React from 'react';
import Shape from './Shape.jsx';

// Quadrant component representing one of the four interactive drop zones.
export default function Quadrant({
  id,
  name,
  label,
  shapes,
}) {
  return (
    <div
      className={`quadrant ${id}`}
    >
      <h2 className="quadrant-title">
        {name} <span className="shape-hint">({label})</span>
      </h2>

      <div className="shapes-container">
        {shapes.map((shape) => (
          <Shape
            key={shape.id}
            id={shape.id}
            name={shape.name}
            type={shape.type}
          />
        ))}
        {shapes.length === 0 && (
          <p className="empty-message">Drop shapes here</p>
        )}
      </div>
    </div>
  );
}
