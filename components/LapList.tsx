import React, { useEffect, useRef } from 'react';
import { Lap } from '../types';
import { formatTime } from '../utils/timeFormatter';

interface LapListProps {
  laps: Lap[];
}

export const LapList: React.FC<LapListProps> = ({ laps }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to top when new lap is added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [laps]);

  if (laps.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6 bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 overflow-hidden flex flex-col max-h-64 shadow-xl">
      <div className="px-6 py-3 bg-slate-800/80 border-b border-slate-700 flex justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
        <span>Lap</span>
        <span>Split</span>
        <span>Total</span>
      </div>
      <div 
        ref={scrollRef}
        className="overflow-y-auto flex-1 p-0 scroll-smooth custom-scrollbar"
      >
        <table className="w-full text-left">
          <tbody>
            {laps.map((lap, index) => {
              // Highlight the fastest and slowest laps if we have enough data
              let rowClass = "border-b border-slate-800/50 text-slate-300 hover:bg-slate-800/50 transition-colors";
              const isFastest = laps.length > 2 && lap.split === Math.min(...laps.map(l => l.split));
              const isSlowest = laps.length > 2 && lap.split === Math.max(...laps.map(l => l.split));

              return (
                <tr key={lap.id} className={`${rowClass} ${index === 0 ? 'bg-cyan-950/20' : ''}`}>
                  <td className="px-6 py-3 font-mono text-sm">
                    <span className="text-slate-500 mr-1">#</span>
                    {String(laps.length - index).padStart(2, '0')}
                  </td>
                  <td className={`px-6 py-3 font-mono text-sm font-medium ${isFastest ? 'text-green-400' : isSlowest ? 'text-red-400' : ''}`}>
                    {formatTime(lap.split)}
                  </td>
                  <td className="px-6 py-3 font-mono text-sm text-slate-400">
                    {formatTime(lap.time)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};