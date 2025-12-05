import React from 'react';
import { formatTimeParts } from '../utils/timeFormatter';

interface DisplayProps {
  time: number;
}

export const Display: React.FC<DisplayProps> = ({ time }) => {
  const { minutes, seconds, milliseconds } = formatTimeParts(time);

  return (
    <div className="flex flex-col items-center justify-center py-10 relative">
      <div className="absolute inset-0 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 flex items-baseline font-mono tracking-tighter tabular-nums select-none">
        <span className="text-7xl sm:text-9xl font-bold text-white drop-shadow-2xl">
          {minutes}
        </span>
        <span className="text-4xl sm:text-6xl text-slate-500 font-light px-2 -translate-y-4 sm:-translate-y-6">:</span>
        <span className="text-7xl sm:text-9xl font-bold text-white drop-shadow-2xl">
          {seconds}
        </span>
        <span className="text-4xl sm:text-6xl text-slate-500 font-light px-2 -translate-y-4 sm:-translate-y-6">.</span>
        <span className="text-5xl sm:text-7xl font-medium text-cyan-400 drop-shadow-lg">
          {milliseconds}
        </span>
      </div>
    </div>
  );
};