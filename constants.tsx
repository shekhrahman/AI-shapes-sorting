
import type { ShapeConfig, ShapeType, Level } from './types';
import { Pizza, GiftBox, Kite, ChocolateBar, Starfish, Honeycomb, StopSign, Birdhouse } from './components/objectShapes';

export const SHAPES: ShapeConfig[] = [
  { name: 'circle', friendlyName: 'Pizza', component: Pizza },
  { name: 'square', friendlyName: 'Gift Box', component: GiftBox },
  { name: 'triangle', friendlyName: 'Kite', component: Kite },
  { name: 'rectangle', friendlyName: 'Chocolate Bar', component: ChocolateBar },
  { name: 'star', friendlyName: 'Starfish', component: Starfish },
  { name: 'hexagon', friendlyName: 'Honeycomb', component: Honeycomb },
  { name: 'octagon', friendlyName: 'Stop Sign', component: StopSign },
  { name: 'pentagon', friendlyName: 'Birdhouse', component: Birdhouse },
];

export const getShapeConfig = (name: ShapeType): ShapeConfig | undefined => {
    return SHAPES.find(s => s.name === name);
}

// Function to generate a set of initial levels
export const generateInitialLevels = (count: number, startingLevel: number = 0): Level[] => {
    const levels: Level[] = [];
    const availableShapes = [...SHAPES];

    for (let i = 0; i < count; i++) {
        // Shuffle shapes to get a random target
        const shuffled = availableShapes.sort(() => 0.5 - Math.random());
        const targetShape = shuffled[0].name;

        const currentLevelNumber = startingLevel + i;
        
        // Difficulty progression: increase options every 5 levels
        let numOptions = 2;
        if (currentLevelNumber >= 10) {
            numOptions = 4;
        } else if (currentLevelNumber >= 5) {
            numOptions = 3;
        }
        
        // Ensure we don't request more options than available shapes
        numOptions = Math.min(numOptions, availableShapes.length);

        let options = [targetShape];
        let otherOptions = shuffled.slice(1);

        while (options.length < numOptions && otherOptions.length > 0) {
            options.push(otherOptions.shift()!.name);
        }
        
        // Shuffle the final options
        options = options.sort(() => 0.5 - Math.random());

        levels.push({
            target: targetShape,
            options: options as ShapeType[],
        });
    }

    return levels;
};
