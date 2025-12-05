import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Display } from './components/Display';
import { Button } from './components/Button';
import { LapList } from './components/LapList';
import { WorkoutGenerator } from './components/WorkoutGenerator';
import { Lap, TimerState } from './types';

function App() {
  const [time, setTime] = useState(0);
  const [timerState, setTimerState] = useState<TimerState>(TimerState.IDLE);
  const [laps, setLaps] = useState<Lap[]>([]);
  const [showAI, setShowAI] = useState(false);

  // References for precise timing
  const startTimeRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);
  const requestRef = useRef<number | null>(null);

  const animate = useCallback(() => {
    const now = performance.now();
    const elapsed = now - startTimeRef.current + accumulatedTimeRef.current;
    setTime(elapsed);
    requestRef.current = requestAnimationFrame(animate);
  }, []);

  const start = () => {
    setTimerState(TimerState.RUNNING);
    startTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
  };

  const stop = () => {
    setTimerState(TimerState.PAUSED);
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    // Calculate final time chunk to ensure accuracy
    accumulatedTimeRef.current += performance.now() - startTimeRef.current;
  };

  const reset = () => {
    setTimerState(TimerState.IDLE);
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    setTime(0);
    accumulatedTimeRef.current = 0;
    setLaps([]);
  };

  const lap = () => {
    const currentTotalTime = time;
    // Calculate split time (time since last lap or start)
    const previousLapTotal = laps.length > 0 ? laps[0].time : 0;
    const splitTime = currentTotalTime - previousLapTotal;

    const newLap: Lap = {
      id: laps.length + 1,
      time: currentTotalTime,
      split: splitTime,
    };

    // Prepend to show newest first
    setLaps([newLap, ...laps]);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none opacity-50"></div>

      <nav className="relative z-10 p-6 flex justify-between items-center max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-lg shadow-lg shadow-cyan-500/25">
             C
           </div>
           <h1 className="text-xl font-bold tracking-tight text-slate-200">ChronoPulse</h1>
        </div>
        <button 
          onClick={() => setShowAI(true)}
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all hover:bg-slate-800"
        >
          <span className="text-sm font-medium text-slate-300 group-hover:text-white">AI Coach</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
        </button>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 w-full max-w-3xl mx-auto relative z-10">
        
        {/* Main Display */}
        <div className="mb-12 scale-100 sm:scale-110 transition-transform">
          <Display time={time} />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 sm:gap-8 mb-12">
          {timerState === TimerState.RUNNING ? (
             <>
                <Button 
                  onClick={lap} 
                  variant="ghost" 
                  className="w-24 h-24 rounded-full !p-0 border-2 border-slate-700 hover:border-slate-500 hover:bg-slate-800"
                >
                  Lap
                </Button>
                <Button 
                  onClick={stop} 
                  variant="danger" 
                  className="w-24 h-24 rounded-full !p-0 shadow-xl shadow-red-900/20 scale-110"
                >
                  Stop
                </Button>
             </>
          ) : (
            <>
               <Button 
                 onClick={reset} 
                 disabled={time === 0}
                 variant="ghost" 
                 className="w-24 h-24 rounded-full !p-0 border-2 border-slate-700 hover:border-slate-500 hover:bg-slate-800 disabled:opacity-30 disabled:border-slate-800"
               >
                 Reset
               </Button>
               <Button 
                 onClick={start} 
                 variant="primary" 
                 className="w-24 h-24 rounded-full !p-0 shadow-xl shadow-cyan-900/20 scale-110"
               >
                 {time === 0 ? 'Start' : 'Resume'}
               </Button>
            </>
          )}
        </div>

        {/* Laps */}
        <div className="w-full">
          <LapList laps={laps} />
        </div>

      </main>

      <footer className="p-6 text-center text-slate-600 text-sm">
        <p>Built with React, Tailwind & Gemini</p>
      </footer>

      {showAI && <WorkoutGenerator onClose={() => setShowAI(false)} />}
    </div>
  );
}

export default App;