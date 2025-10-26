
// FIX: Imported FC type from 'react' to resolve namespace error.
import type { FC } from 'react';

export type ShapeType = 
  | 'circle'
  | 'square'
  | 'triangle'
  | 'rectangle'
  | 'star'
  | 'hexagon'
  | 'octagon'
  | 'pentagon';

export interface ShapeConfig {
  name: ShapeType;
  friendlyName: string;
  // FIX: Changed React.FC to FC.
  component: FC<{ mode?: 'outline' | 'default'; className?: string }>;
}

export interface Level {
  target: ShapeType;
  options: ShapeType[];
}

export interface Mistake {
  target: ShapeType;
  dropped: ShapeType;
}

export interface AnalysisResult {
  shape1: ShapeType | null;
  shape2: ShapeType | null;
}
