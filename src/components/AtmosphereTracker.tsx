import React, { useState, useEffect } from 'react';
import { Plane, Radio, Disc, Volume2, CloudRain, ShieldCheck, Thermometer } from 'lucide-react';

export default function AtmosphereTracker() {
  const [pressure, setPressure] = useState(1.013);
  const [noiseLevel, setNoiseLevel] = useState(38); // dB
  const [temperature, setTemperature] = useState(21.5); // °C
  
  // Minor simulator to bring the dashboard of "Aeroheart Atmosphere" alive
  useEffect(() => {
    const timer = setInterval(() => {
      setPressure(p => +(p + (Math.random() - 0.5) * 0.002).toFixed(3));
      setNoiseLevel(n => {
        const delta = Math.floor((Math.random() - 0.5) * 4);
        const next = n + delta;
        return next < 30 ? 30 : next > 52 ? 52 : next;
      });
      setTemperature(t => +(t + (Math.random() - 0.5) * 0.1).toFixed(1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs" id="atmosphere-card">
      <div className="flex items-center space-x-2 border-b border-stone-100 pb-4">
        <Radio className="h-4 w-4 text-emerald-500 animate-pulse" />
        <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stone-800">
          Live Aero-Atmospherics
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        
        {/* Metric 1: Cafe Pressure */}
        <div className="rounded-2xl bg-stone-50 p-4 border border-stone-100/50">
          <div className="flex items-center space-x-1.5 text-[8px] font-mono uppercase tracking-wider text-stone-400">
            <Plane className="h-3 w-3 text-stone-400" />
            <span>Cabin Pressure</span>
          </div>
          <div className="mt-2 text-base font-semibold text-stone-800 font-mono">
            {pressure} <span className="text-[9px] font-medium text-stone-400">atm</span>
          </div>
          <span className="text-[9px] text-emerald-600 font-mono font-medium block mt-1">
            &bull; Balanced Altitude
          </span>
        </div>

        {/* Metric 2: Ambient Noise Level */}
        <div className="rounded-2xl bg-stone-50 p-4 border border-stone-100/50">
          <div className="flex items-center space-x-1.5 text-[8px] font-mono uppercase tracking-wider text-stone-400">
            <Volume2 className="h-3 w-3 text-stone-400" />
            <span>Decibel Level</span>
          </div>
          <div className="mt-2 text-base font-semibold text-stone-800 font-mono">
            {noiseLevel} <span className="text-[9px] font-medium text-stone-400">dB</span>
          </div>
          <span className="text-[9px] text-stone-500 font-mono block mt-1">
            {noiseLevel < 40 ? '📚 Library Silence' : noiseLevel < 48 ? '🍵 Soft Jazz Chatter' : '🎙️ Lively Coffee-Bar'}
          </span>
        </div>

        {/* Metric 3: Air Temperature */}
        <div className="rounded-2xl bg-stone-50 p-4 border border-stone-100/50">
          <div className="flex items-center space-x-1.5 text-[8px] font-mono uppercase tracking-wider text-stone-400">
            <Thermometer className="h-3 w-3 text-stone-400" />
            <span>Internal Temp</span>
          </div>
          <div className="mt-2 text-base font-semibold text-stone-800 font-mono">
            {temperature}°C
          </div>
          <span className="text-[9px] text-stone-500 font-mono block mt-1">
            Climate Optimized
          </span>
        </div>

        {/* Metric 4: Ambient Music */}
        <div className="rounded-2xl bg-stone-50 p-4 border border-stone-100/50">
          <div className="flex items-center space-x-1.5 text-[8px] font-mono uppercase tracking-wider text-stone-400">
            <Disc className="h-3 w-3 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Cabin Playlist</span>
          </div>
          <div className="mt-2 truncate text-xs font-semibold text-stone-800">
            Horizon Flight Lofi
          </div>
          <span className="text-[9px] text-stone-500 font-mono block mt-1 truncate">
            by Tokyo Chill Radio
          </span>
        </div>

      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-xl bg-stone-900 px-4 py-2 text-stone-300 text-[10px] gap-2">
        <div className="flex items-center space-x-2 font-mono">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400"></span>
          <span>CURRENT BATCH ORIGIN:</span>
          <strong className="text-white font-semibold">Ethiopia Gesha &bull; Washed Process</strong>
        </div>
        <div className="flex items-center space-x-1 font-mono text-stone-400 text-[9px]">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
          <span>ROASTED LOCALLY MAY 28, 2026</span>
        </div>
      </div>
    </div>
  );
}
