import React, { useState } from 'react';
import { VIBE_QUIZ, SEASONAL_MENU } from '../data/menu';
import { MenuItem, TableType } from '../types';
import { Compass, Sun, Flame, Coffee, Sparkles, Target, Wind, Heart, Zap, Feather, Cloud, ArrowRight, RotateCcw, Check } from 'lucide-react';

interface VibeMatcherProps {
  onClose: () => void;
  onApplyRecommendation: (tableType: TableType, recommendedItem: MenuItem) => void;
}

export default function VibeMatcher({ onClose, onApplyRecommendation }: VibeMatcherProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Map icons string to components
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Compass': return <Compass className="h-4 w-4" />;
      case 'Sun': return <Sun className="h-4 w-4" />;
      case 'Flame': return <Flame className="h-4 w-4" />;
      case 'Coffee': return <Coffee className="h-4 w-4" />;
      case 'Sparkles': return <Sparkles className="h-4 w-4" />;
      case 'Target': return <Target className="h-4 w-4" />;
      case 'Wind': return <Wind className="h-4 w-4 text-emerald-500" />;
      case 'Heart': return <Heart className="h-4 w-4" />;
      case 'Zap': return <Zap className="h-4 w-4 text-amber-500" />;
      case 'Feather': return <Feather className="h-4 w-4 text-purple-400" />;
      case 'Cloud': return <Cloud className="h-4 w-4 text-sky-400" />;
      default: return <Sparkles className="h-4 w-4" />;
    }
  };

  const handleSelectOption = (value: string) => {
    const updatedAnswers = [...answers, value];
    setAnswers(updatedAnswers);
    
    if (currentStep < VIBE_QUIZ.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResults(false);
  };

  const getRecommendations = () => {
    const tableType = (answers[0] || 'window-booth') as TableType;
    const sensoryGoal = answers[1] || 'classic';
    const caffeinePref = answers[2] || 'medium';

    // Find custom item
    let recommendedItem = SEASONAL_MENU[0]; // default
    if (sensoryGoal === 'effervescent') {
      recommendedItem = SEASONAL_MENU.find(i => i.id === 'm4') || SEASONAL_MENU[0]; // Jetstream Espresso Tonic
    } else if (sensoryGoal === 'calm') {
      recommendedItem = SEASONAL_MENU.find(i => i.id === 'm2') || SEASONAL_MENU[1]; // Lavender Altitude Latte
    } else if (sensoryGoal === 'focused') {
      recommendedItem = SEASONAL_MENU.find(i => i.id === 'm3') || SEASONAL_MENU[2]; // Whispering Peach Pour-Over
    } else if (sensoryGoal === 'comfort') {
      recommendedItem = SEASONAL_MENU.find(i => i.id === 'm5') || SEASONAL_MENU[4]; // Cloud Nine Soufflé Pancake
    }

    // Alternative option
    const altItem = SEASONAL_MENU.find(i => i.id !== recommendedItem.id && i.caffeine === caffeinePref) || SEASONAL_MENU[1];

    let zoneLabel = "The Aviator Deck Terrace";
    if (tableType === 'window-booth') zoneLabel = "Daylight Window Cabins";
    else if (tableType === 'cozy-corner') zoneLabel = "Hearth & Bibliotech Sanctuary";
    else if (tableType === 'bar-counter') zoneLabel = "The Centrifugal Brew Bar";

    return { tableType, recommendedItem, altItem, zoneLabel };
  };

  const activeQuestion = VIBE_QUIZ[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-xs" id="vibe-matcher-modal">
      <div className="relative w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl md:p-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close trigger */}
        <button 
          onClick={onClose}
          id="close-vibe-matcher"
          className="absolute right-6 top-6 rounded-full p-2 text-stone-400 hover:bg-stone-50 hover:text-stone-700 transition-colors"
        >
          <span className="sr-only">Close</span>
          &times;
        </button>

        {!showResults ? (
          <div>
            {/* Header progress info */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-widest text-stone-400">
                Aero Balance State Finder
              </span>
              <span className="font-mono text-xs text-stone-500 font-bold">
                {currentStep + 1} / {VIBE_QUIZ.length}
              </span>
            </div>

            {/* Progress line */}
            <div className="mt-2 h-1 w-full bg-stone-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-stone-900 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / VIBE_QUIZ.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Text */}
            <h3 className="mt-6 font-sans text-xl font-light text-stone-900 leading-snug">
              {activeQuestion.text}
            </h3>

            {/* Options list */}
            <div className="mt-8 space-y-3">
              {activeQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  id={`vibe-option-${currentStep}-${idx}`}
                  onClick={() => handleSelectOption(option.value)}
                  className="flex w-full items-center justify-between rounded-2xl border border-stone-155 bg-white p-4 text-left transition-all duration-300 hover:border-stone-900 hover:bg-stone-50 hover:-translate-y-0.5"
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-stone-50 text-stone-600 border border-stone-100 text-sm">
                      {renderIcon(option.icon)}
                    </div>
                    <span className="text-xs font-medium text-stone-700">
                      {option.text}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-stone-400" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {/* Results Screen */}
            {(() => {
              const { tableType, recommendedItem, altItem, zoneLabel } = getRecommendations();
              return (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600 border border-amber-200">
                      <Sparkles className="h-5 w-5 animate-pulse" />
                    </div>
                    <h3 className="mt-3 font-sans text-xl font-normal text-stone-900 tracking-tight">
                      Your Aero-Coordinates Locked
                    </h3>
                    <p className="mt-1 text-xs text-stone-400 font-mono uppercase tracking-widest">
                      Matched to summer 2026 Flight-Path
                    </p>
                  </div>

                  {/* Recommendation block breakdown */}
                  <div className="space-y-4">
                    {/* Zone Rec */}
                    <div className="rounded-2xl border border-stone-150 bg-stone-50/50 p-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-stone-400">Recommended Zone</div>
                      <h4 className="mt-1 text-sm font-semibold text-stone-800">{zoneLabel}</h4>
                      <p className="text-[11px] text-stone-400 font-light mt-0.5">
                        Perfect match for your desired sensory ambiance and energy level today.
                      </p>
                    </div>

                    {/* Flight item Rec */}
                    <div className="rounded-2xl border border-stone-150 bg-white p-4 flex items-center justify-between">
                      <div className="pr-2">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-amber-600 font-bold">Signature Pairing Order</div>
                        <h4 className="mt-1 text-sm font-semibold text-stone-900">{recommendedItem.name}</h4>
                        <p className="text-[11px] text-stone-400 line-clamp-2 mt-0.5 font-light">
                          {recommendedItem.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <span className="font-mono text-xs font-bold text-stone-700">${recommendedItem.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Application */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      id="apply-vibe-rec-btn"
                      onClick={() => {
                        onApplyRecommendation(tableType, recommendedItem);
                        onClose();
                      }}
                      className="flex-1 rounded-2xl bg-stone-900 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-colors hover:bg-stone-800 text-center"
                    >
                      Lock Rec & Start Reservation
                    </button>
                    
                    <button
                      id="reset-vibe-quiz-btn"
                      onClick={resetQuiz}
                      className="flex h-12 items-center justify-center rounded-2xl border border-stone-200 px-4 text-stone-500 hover:bg-stone-100 transition-colors"
                      title="Re-calibrate Vibe"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
