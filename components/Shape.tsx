
import React, { useState } from 'react';
import type { ShapeType } from '../types';
import { getShapeConfig } from '../constants';

interface ShapeProps {
  name: ShapeType;
  animationDelay?: string;
}

export const Shape: React.FC<ShapeProps> = ({ name, animationDelay = '0ms' }) => {
  const [isDragging, setIsDragging] = useState(false);
  const config = getShapeConfig(name);

  if (!config) return null;
  
  const ShapeComponent = config.component;

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', name);
    e.dataTransfer.effectAllowed = 'move';
    // Use a timeout to allow the browser to capture the ghost image before style changes
    setTimeout(() => {
        setIsDragging(true);
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(false);
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const draggingClasses = isDragging ? 'opacity-50 scale-110' : '';

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onContextMenu={handleContextMenu}
      className={`w-28 h-28 md:w-36 md:h-36 p-2 cursor-grab active:cursor-grabbing transform transition-all duration-200 hover:scale-110 flex items-center justify-center animate-fadeInUp ${draggingClasses}`}
      style={{ animationDelay, willChange: 'transform' }}
    >
      <ShapeComponent className="w-full h-full" style={{ filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.15))' }}/>
    </div>
  );
};
