import React from 'react';
import Shape from './Shape.jsx';

// Quadrant component representing one of the four interactive drop zones.
export default function Quadrant({
  id,
  name,
  label,
  shapes,
  isDragOver,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragStartShape,
}) {
  return (
    <div
      className={`quadrant ${id} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={(e) => onDragOver(e, id)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, id)}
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
            onDragStart={onDragStartShape}
          />
        ))}
        {shapes.length === 0 && (
          <p className="empty-message">Drop shapes here</p>
        )}
      </div>
    </div>
  );
}
