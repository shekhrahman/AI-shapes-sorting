
import React, { useState } from 'react';
import type { ShapeType } from '../types';
import { getShapeConfig } from '../constants';
import { CheckIcon, XIcon } from './icons';

interface TargetProps {
  shape: ShapeType;
  onDrop: (shape: ShapeType) => void;
  status: boolean | null;
}

export const Target: React.FC<TargetProps> = ({ shape, onDrop, status }) => {
  const [isOver, setIsOver] = useState(false);
  const config = getShapeConfig(shape);

  if (!config) return null;

  const ShapeComponent = config.component;

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
    const droppedShape = e.dataTransfer.getData('text/plain') as ShapeType;
    if (droppedShape) {
      onDrop(droppedShape);
    }
  };

  const baseClasses = "relative w-48 h-48 md:w-64 md:h-64 p-4 border-4 rounded-3xl flex items-center justify-center transition-all duration-300";
  
  let stateClasses = "border-dashed border-amber-600/50 bg-amber-50/50";
  let animationClass = "";

  if (isOver) {
    stateClasses = "border-solid border-orange-500 bg-orange-100 scale-105";
  }
  if (status === true) {
    stateClasses = "border-solid border-green-400 bg-green-100/80 scale-110";
    animationClass = "animate-tada";
  }
  if (status === false) {
    stateClasses = "border-solid border-red-400 bg-red-100/80 scale-95";
    animationClass = "animate-shake";
  }
  
  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`${baseClasses} ${stateClasses} ${animationClass}`}
    >
      <ShapeComponent 
        mode="outline" 
        className={`w-full h-full text-amber-600/60 transition-colors duration-300 ${isOver ? 'text-orange-500 animate-pulse-glow' : ''}`}
      />

       {status === true && (
        <div className="absolute inset-0 flex items-center justify-center">
            <CheckIcon className="w-24 h-24 text-green-500 animate-boing" />
        </div>
      )}
      {status === false && (
         <div className="absolute inset-0 flex items-center justify-center">
            <XIcon className="w-24 h-24 text-red-500 animate-boing" />
        </div>
      )}
    </div>
  );
};