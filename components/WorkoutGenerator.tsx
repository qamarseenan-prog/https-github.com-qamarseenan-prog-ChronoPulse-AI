import React, { useState } from 'react';
import { Button } from './Button';
import { generateWorkout } from '../services/geminiService';
import { WorkoutPlan } from '../types';

interface WorkoutGeneratorProps {
  onClose: () => void;
}

export const WorkoutGenerator: React.FC<WorkoutGeneratorProps> = ({ onClose }) => {
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState(15);
  const [intensity, setIntensity] = useState('High Intensity (HIIT)');
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateWorkout(duration, intensity);
      setPlan(result);
    } catch (err) {
      setError("Failed to generate workout. Please check your connection and API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-850">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <h2 className="text-xl font-bold text-white">AI Coach</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {!plan ? (
            <div className="space-y-6">
              <p className="text-slate-400">
                Let Gemini design a custom workout for you to track with your new stopwatch.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Duration (minutes)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="5" 
                      max="60" 
                      step="5"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full accent-cyan-500 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-cyan-400 font-mono font-bold w-12 text-right">{duration}m</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Intensity / Style</label>
                  <select 
                    value={intensity}
                    onChange={(e) => setIntensity(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  >
                    <option>High Intensity (HIIT)</option>
                    <option>Cardio Endurance</option>
                    <option>Strength Training</option>
                    <option>Yoga / Stretching</option>
                    <option>Tabata</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button fullWidth onClick={handleGenerate} disabled={loading}>
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Designing Workout...
                  </>
                ) : (
                  'Generate Plan'
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-1">{plan.title}</h3>
                <p className="text-cyan-400 font-medium">{duration} Min • {intensity}</p>
              </div>

              <div className="space-y-3">
                {plan.exercises.map((ex, idx) => (
                  <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-800 flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-lg">{ex.name}</h4>
                      <p className="text-slate-400 text-sm mt-1">{ex.notes}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <span className="inline-block bg-slate-700 text-cyan-400 px-3 py-1 rounded-full text-xs font-bold font-mono">
                        {ex.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button variant="secondary" fullWidth onClick={() => setPlan(null)}>
                Generate New
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};