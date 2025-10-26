
import React, { useState, useEffect, useCallback } from 'react';
import { GameBoard } from './components/GameBoard';
import { FeedbackModal } from './components/FeedbackModal';
import { Background } from './components/Background';
import { SHAPES, generateInitialLevels } from './constants';
import type { ShapeType, Mistake, Level, AnalysisResult } from './types';
import { analyzeMistakes, generateFeedbackScript, generateSpeech } from './services/geminiService';
import { playAudio } from './utils/audioUtils';

const ENCOURAGING_PHRASES = [
  "Awesome!",
  "Great job!",
  "You got it!",
  "Well done!",
  "Fantastic!",
  "Super!",
  "Woo-hoo!",
];

const App: React.FC = () => {
  const [levels, setLevels] = useState<Level[]>(generateInitialLevels(5, 0));
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [mistakeHistory, setMistakeHistory] = useState<Mistake[]>([]);
  const [score, setScore] = useState(0);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<{ script: string; audioData: string; shapes: [ShapeType, ShapeType] } | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);

  const triggerAIAnalysis = useCallback(async () => {
    if (mistakeHistory.length < 3) return; // Don't run AI for too few mistakes

    setIsLoadingAI(true);
    try {
      const analysis: AnalysisResult = await analyzeMistakes(mistakeHistory);
      if (analysis && analysis.shape1 && analysis.shape2) {
        const shape1 = analysis.shape1 as ShapeType;
        const shape2 = analysis.shape2 as ShapeType;
        
        const script = await generateFeedbackScript(shape1, shape2);
        const audioData = await generateSpeech(script);

        setAiFeedback({ script, audioData, shapes: [shape1, shape2] });
        setShowFeedbackModal(true);

        // Create new adaptive levels
        const adaptiveLevels: Level[] = [
          { target: shape1, options: [shape1, shape2].sort(() => Math.random() - 0.5) as [ShapeType, ShapeType] },
          { target: shape2, options: [shape1, shape2].sort(() => Math.random() - 0.5) as [ShapeType, ShapeType] },
          { target: shape1, options: [shape1, shape2, SHAPES.find(s => s.name !== shape1 && s.name !== shape2)!.name as ShapeType].sort(() => Math.random() - 0.5) as [ShapeType, ShapeType, ShapeType]},
        ];
        
        // Insert adaptive levels after the current one
        setLevels(prevLevels => {
            const newLevels = [...prevLevels];
            newLevels.splice(currentLevelIndex + 1, 0, ...adaptiveLevels);
            return newLevels;
        });

        setMistakeHistory([]); // Clear history after generating feedback
      }
    } catch (error) {
      console.error("AI analysis failed:", error);
    } finally {
      setIsLoadingAI(false);
    }
  }, [mistakeHistory, currentLevelIndex]);

  useEffect(() => {
    if (mistakeHistory.length > 0 && mistakeHistory.length % 3 === 0) {
      triggerAIAnalysis();
    }
  }, [mistakeHistory, triggerAIAnalysis]);

  const handleCorrectDrop = () => {
    setScore(s => s + 10);
    setLastCorrect(true);

    // Play encouragement audio in the background (fire and forget)
    const playEncouragement = async () => {
        const phrase = ENCOURAGING_PHRASES[Math.floor(Math.random() * ENCOURAGING_PHRASES.length)];
        try {
            const audioData = await generateSpeech(phrase);
            await playAudio(audioData);
        } catch (error) {
            console.error("Failed to play encouragement audio:", error);
        }
    };
    playEncouragement();

    setTimeout(() => {
        if (currentLevelIndex < levels.length - 1) {
            setCurrentLevelIndex(i => i + 1);
        } else {
            // Game finished, generate more levels with increased difficulty
            setLevels(prev => [...prev, ...generateInitialLevels(5, prev.length)]);
            setCurrentLevelIndex(i => i + 1);
        }
        setLastCorrect(null);
    }, 1000);
  };

  const handleIncorrectDrop = (droppedShape: ShapeType) => {
    const newMistake: Mistake = {
      target: levels[currentLevelIndex].target,
      dropped: droppedShape,
    };
    setMistakeHistory(prev => [...prev, newMistake]);
    setScore(s => Math.max(0, s - 5));
    setLastCorrect(false);
     setTimeout(() => {
        setLastCorrect(null);
    }, 1000);
  };
  
  const handlePlayFeedback = async () => {
    if (aiFeedback?.audioData) {
      await playAudio(aiFeedback.audioData);
    }
  };

  const currentLevel = levels[currentLevelIndex];

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 font-sans text-gray-700 overflow-hidden">
      <Background />
      <div className="w-full max-w-4xl mx-auto z-10">
        <header className="text-center mb-6">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-900/80 drop-shadow-md" style={{fontFamily: "'Comic Sans MS', cursive, sans-serif", textShadow: '3px 3px 0px #FBBF24'}}>
            Adaptive Shape Sorter
          </h1>
          <p className="text-amber-700 mt-2 text-lg font-semibold">Let's learn shapes with fun objects!</p>
        </header>

        <div className="bg-[#FFFBEB]/80 backdrop-blur-sm rounded-3xl shadow-2xl p-4 md:p-8 border-4 border-white/50">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                <div className="text-2xl font-bold bg-sky-200/80 text-sky-800 rounded-full px-5 py-2">Level: {currentLevelIndex + 1}</div>
                <div className="text-2xl font-bold bg-lime-200/80 text-lime-800 rounded-full px-5 py-2">Score: {score}</div>
            </div>
          
            {currentLevel ? (
              <GameBoard
                key={currentLevelIndex}
                level={currentLevel}
                onCorrectDrop={handleCorrectDrop}
                onIncorrectDrop={handleIncorrectDrop}
                status={lastCorrect}
              />
            ) : (
                <div className="text-center p-10">
                    <h2 className="text-3xl font-bold text-green-600">You're a Shape Master!</h2>
                    <p className="mt-2">Loading more fun levels...</p>
                </div>
            )}
        </div>
      </div>
      
      {isLoadingAI && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg flex items-center gap-4">
            <svg className="animate-spin h-8 w-8 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-lg font-medium text-gray-700">AI is thinking up a helpful tip...</span>
          </div>
        </div>
      )}

      {showFeedbackModal && aiFeedback && (
        <FeedbackModal
          feedback={aiFeedback}
          onPlay={handlePlayFeedback}
          onClose={() => setShowFeedbackModal(false)}
        />
      )}
    </div>
  );
};

export default App;