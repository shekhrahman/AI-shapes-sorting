
import React from 'react';
import { Shape } from './Shape';
import { SpeakerIcon } from './icons';
import type { ShapeType } from '../types';

interface FeedbackModalProps {
  feedback: {
    script: string;
    audioData: string;
    shapes: [ShapeType, ShapeType];
  };
  onPlay: () => void;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ feedback, onPlay, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-[#FFFDE7] rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center relative transform transition-all animate-fadeIn border-4 border-white/80"
        style={{ animationDuration: '0.5s' }}
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <h2 className="text-3xl font-bold text-orange-500 mb-4 drop-shadow-sm">A Helpful Tip!</h2>
        <p className="text-gray-600 text-lg mb-6">{feedback.script}</p>

        <div className="flex justify-center items-center gap-4 mb-8">
            <div className="transform -rotate-12 animate-fadeInUp" style={{animationDelay: '100ms'}}><Shape name={feedback.shapes[0]} /></div>
            <div className="text-4xl font-bold text-gray-300 animate-fadeInUp" style={{animationDelay: '200ms'}}>&</div>
            <div className="transform rotate-12 animate-fadeInUp" style={{animationDelay: '300ms'}}><Shape name={feedback.shapes[1]} /></div>
        </div>

        <div className="flex flex-col items-center gap-4">
            <button
                onClick={onPlay}
                className="bg-teal-400 hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-full text-lg flex items-center gap-2 transition-transform transform hover:scale-105 hover:rotate-[-2deg] shadow-lg"
            >
                <SpeakerIcon className="w-6 h-6" />
                Listen
            </button>
            <button
                onClick={onClose}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 hover:rotate-[2deg] shadow-lg"
            >
                Keep Playing!
            </button>
        </div>
      </div>
    </div>
  );
};