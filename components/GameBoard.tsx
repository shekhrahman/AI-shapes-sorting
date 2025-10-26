
import React from 'react';
import { Target } from './Target';
import { Shape } from './Shape';
import type { Level, ShapeType } from '../types';
import { getShapeConfig } from '../constants';

interface GameBoardProps {
  level: Level;
  onCorrectDrop: () => void;
  onIncorrectDrop: (droppedShape: ShapeType) => void;
  status: boolean | null;
}

export const GameBoard: React.FC<GameBoardProps> = ({ level, onCorrectDrop, onIncorrectDrop, status }) => {
  const targetConfig = getShapeConfig(level.target);

  const handleDrop = (droppedShape: ShapeType) => {
    if (droppedShape === level.target) {
      onCorrectDrop();
    } else {
      onIncorrectDrop(droppedShape);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8 animate-fadeInUp">
      <div className="flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-4 text-orange-800/90 drop-shadow-sm">Drag the {targetConfig?.friendlyName} here!</h2>
        <Target shape={level.target} onDrop={handleDrop} status={status} />
      </div>
      <div className="w-full h-1 bg-gray-200/50 rounded-full my-4"></div>
      <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap">
        {level.options.map((shapeName, index) => (
          <Shape 
            key={shapeName} 
            name={shapeName} 
            animationDelay={`${index * 100}ms`} 
          />
        ))}
      </div>
    </div>
  );
};