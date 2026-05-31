import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Plane, Compass, Navigation, Wind, Crosshair, HelpCircle, Eye } from 'lucide-react';

interface Waypoint {
  x: number;
  y: number;
  id: string;
}

export default function AviationMotion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [planeState, setPlaneState] = useState({
    x: 150,
    y: 120,
    angle: 45,
    speed: 120, // Knots equivalent
    altitude: 450, // FL
    gForce: 1.0,
    bankingAngle: 0
  });

  const [waypoints, setWaypoints] = useState<Waypoint[]>([
    { x: 300, y: 80, id: 'wp-1' },
    { x: 450, y: 180, id: 'wp-2' },
    { x: 200, y: 220, id: 'wp-3' }
  ]);

  const [activeWaypointIdx, setActiveWaypointIdx] = useState(0);
  const [radarSweepAngle, setRadarSweepAngle] = useState(0);
  const [isAutoLoop, setIsAutoLoop] = useState(true);

  // Soundless visual particle trails
  const [trails, setTrails] = useState<{ x: number; y: number; id: number; opacity: number }[]>([]);

  // Rotate radar grid sweep
  useEffect(() => {
    const timer = setInterval(() => {
      setRadarSweepAngle(prev => (prev + 3) % 360);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  // Physics animation loop
  useEffect(() => {
    let lastTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000; // secs elapsed
      lastTime = now;

      setPlaneState(prev => {
        if (waypoints.length === 0) return prev;

        const target = waypoints[activeWaypointIdx % waypoints.length];
        
        // Vector pointing to target way-point
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // If very close to target, cycle to next
        if (distance < 12) {
          if (isAutoLoop) {
            setActiveWaypointIdx(prevIdx => (prevIdx + 1) % waypoints.length);
          } else {
            // Remove resolved manual waypoint
            setWaypoints(prevWps => prevWps.filter((_, idx) => idx !== activeWaypointIdx % waypoints.length));
          }
          return prev;
        }

        // Desired angle toward target (Cartesian to aircraft degree coordinate system)
        const targetAngleRad = Math.atan2(dy, dx);
        let targetAngleDeg = (targetAngleRad * 180) / Math.PI;
        
        // Normalize angle to [0, 360)
        targetAngleDeg = (targetAngleDeg + 360) % 360;
        let currentAngleNormalized = (prev.angle + 360) % 360;

        // Find shortest angular turn delta
        let turnDelta = targetAngleDeg - currentAngleNormalized;
        if (turnDelta > 180) turnDelta -= 360;
        if (turnDelta < -180) turnDelta += 360;

        // Apply smooth cornering limit matching speed
        const turnSpeed = 90; // degrees per second maximum turn rate
        const maxTurnThisFrame = turnSpeed * dt;
        const actualTurn = Math.max(-maxTurnThisFrame, Math.min(maxTurnThisFrame, turnDelta));
        const nextAngle = (prev.angle + actualTurn + 360) % 360;

        // Calculate responsive banking angle based on rate of turn
        const targetBanking = (actualTurn / dt) * 0.45; // Roll proportional to turn rate
        const bankingSmoothFactor = 0.15;
        const nextBanking = prev.bankingAngle + (targetBanking - prev.bankingAngle) * bankingSmoothFactor;

        // Dynamic speed based on alignment to target
        const alignmentFactor = Math.cos((actualTurn * Math.PI) / 180);
        const targetSpeed = alignmentFactor > 0.8 ? 160 : 95;
        const speedSmoothFactor = 0.1;
        const nextSpeed = prev.speed + (targetSpeed - prev.speed) * speedSmoothFactor;

        // Dynamic Altitude (ascends on straight lines, descents slightly when leaning into a tight banking turn)
        const targetAlt = 450 + Math.abs(nextBanking) * -1.8;
        const nextAlt = prev.altitude + (targetAlt - prev.altitude) * 0.05;

        // Simulated gravitational G-Forces based on centrifugal rate of turn
        const calculatedG = 1.0 + Math.abs(actualTurn / dt) * 0.015;

        // Compute step velocity
        const velocity = nextSpeed * 0.65; // speed multiplier for animation translation
        const angleRad = (nextAngle * Math.PI) / 180;
        const nextX = prev.x + Math.cos(angleRad) * velocity * dt;
        const nextY = prev.y + Math.sin(angleRad) * velocity * dt;

        // Append to trail
        if (Math.random() > 0.65) {
          setTrails(t => [
            { x: nextX, y: nextY, id: Math.random(), opacity: 1.0 },
            ...t.slice(0, 15)
          ]);
        }

        return {
          x: nextX,
          y: nextY,
          angle: nextAngle,
          speed: nextSpeed,
          altitude: nextAlt,
          gForce: calculatedG,
          bankingAngle: nextBanking
        };
      });

      // Slowly fade out existing trail points
      setTrails(prevTrails =>
        prevTrails
          .map(t => ({ ...t, opacity: t.opacity - 0.05 }))
          .filter(t => t.opacity > 0)
      );

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [waypoints, activeWaypointIdx, isAutoLoop]);

  // Click on tactical radar component to inject a custom waypoint
  const handleRadarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newWp: Waypoint = {
      x,
      y,
      id: `custom-wp-${Date.now()}`
    };

    if (e.shiftKey) {
      // Append secondary waypoint
      setWaypoints(prev => [...prev, newWp]);
    } else {
      // Clear auto path and set sole target
      setIsAutoLoop(false);
      setWaypoints([newWp]);
      setActiveWaypointIdx(0);
    }
  };

  const handleResetLoop = () => {
    setWaypoints([
      { x: 300, y: 80, id: 'wp-1' },
      { x: 450, y: 180, id: 'wp-2' },
      { x: 200, y: 220, id: 'wp-3' }
    ]);
    setActiveWaypointIdx(0);
    setIsAutoLoop(true);
  };

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-6" id="aviation-motion-widget">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-stone-100 pb-4 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-amber-800 font-bold">
            <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>Aviation Flight Dynamics Engine</span>
          </div>
          <h3 className="mt-1 font-sans text-lg font-light text-stone-900">
            Interactive Flight Radar & Autopilot
          </h3>
          <p className="text-xs text-stone-400 font-light mt-0.5">
            Click anywhere inside the tactical radar to pilot the aircraft with smooth banking vectors and realistic climb paths.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-radar-reset-loop"
            onClick={handleResetLoop}
            className="rounded-lg border border-stone-200 px-3 py-1.5 text-[10px] font-mono tracking-wider uppercase text-stone-500 hover:bg-stone-50 transition-colors"
          >
            Reset Preset Flight Path
          </button>
          <div className="rounded-lg bg-stone-100 px-3 py-1.5 text-[10px] font-mono tracking-wider text-stone-600">
            RADAR STATUS: <span className="text-emerald-600 font-bold">LIVE SWEED</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Tactical Radar Screen (8 Column space) */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div
            ref={containerRef}
            onClick={handleRadarClick}
            className="relative aspect-video w-full rounded-2xl border border-stone-300 bg-stone-950 overflow-hidden cursor-crosshair group shadow-inner"
            id="radar-screen-canvas"
          >
            {/* Compass sweep grid lines */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="h-[90%] w-[90%] rounded-full border border-stone-800 border-dashed"></div>
              <div className="absolute h-[60%] w-[60%] rounded-full border border-stone-800/80"></div>
              <div className="absolute h-[30%] w-[30%] rounded-full border border-stone-800"></div>
              <div className="absolute h-[5px] w-[5px] rounded-full bg-emerald-500 shadow-lg shadow-emerald-400"></div>
              
              {/* Radar Sweeper Line */}
              <div 
                className="absolute left-1/2 top-1/2 h-1/2 w-1.5 origin-bottom bg-gradient-to-t from-emerald-500/0 to-emerald-500/20"
                style={{ transform: `rotate(${radarSweepAngle}deg) translate(-50%, -100%)` }}
              ></div>

              {/* Grid axes */}
              <div className="absolute h-full w-[1px] bg-stone-800/40"></div>
              <div className="absolute w-full h-[1px] bg-stone-800/40"></div>
              
              {/* Airway Markers info */}
              <span className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[8px] text-stone-600 tracking-wider">HDG 360° [ NORTH ]</span>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[8px] text-stone-600 tracking-wider">HDG 180° [ SOUTH ]</span>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[8px] text-stone-600 tracking-wider">HDG 270° [ WEST ]</span>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[8px] text-stone-600 tracking-wider">HDG 090° [ EAST ]</span>
            </div>

            {/* Click interactive crosshair hint */}
            <div className="absolute bottom-3 right-4 pointer-events-none font-mono text-[8px] text-stone-500 text-right space-y-0.5 uppercase opacity-75">
              <div>Shift + Click to add queue</div>
              <div>Single Click to direct pilot</div>
            </div>

            {/* Render Waypoint targets */}
            {waypoints.map((wp, index) => (
              <div
                key={wp.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
                style={{ left: wp.x, top: wp.y }}
              >
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <div className="absolute h-4 w-4 bg-amber-400/20 border border-amber-300 rounded-full animate-ping"></div>
                  <Crosshair className="h-3.5 w-3.5 text-amber-400" />
                </div>
                <span className="font-mono text-[7px] text-amber-300 tracking-wider uppercase bg-stone-900/90 px-1 py-0.5 rounded-sm border border-stone-800 -mt-1">
                  WP #{index+1}
                </span>
              </div>
            ))}

            {/* Visual particle vapor trail lines */}
            {trails.map(t => (
              <div
                key={t.id}
                className="absolute h-1 w-1 bg-gradient-to-tr from-sky-400 to-amber-200 rounded-full pointer-events-none"
                style={{
                  left: t.x,
                  top: t.y,
                  opacity: t.opacity,
                  transform: 'scale(1.5)'
                }}
              ></div>
            ))}

            {/* Render the Aircraft model */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-75"
              style={{
                left: planeState.x,
                top: planeState.y,
                transform: `translate(-50%, -50%) rotate(${planeState.angle - 90}deg) scale(1.15)`
              }}
            >
              {/* Plane Icon with graphic roll/banking shadow effect */}
              <div 
                className="relative text-white transition-all duration-100"
                style={{
                  transform: `skewX(${planeState.bankingAngle * 0.4}deg) rotateY(${planeState.bankingAngle}deg)`
                }}
              >
                <Plane className="h-7 w-7 stroke-[1.5] text-stone-50 drop-shadow-[0_4px_8px_rgba(255,255,255,0.25)]" />
                
                {/* Simulated navigation wing tip lights */}
                <div className="absolute left-[3px] top-[14px] h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></div>
                <div className="absolute right-[3px] top-[14px] h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Autopilot Analytics Dash (4 Column space) */}
        <div className="lg:col-span-4 rounded-2xl bg-stone-50 p-5 border border-stone-200/80 space-y-4 shadow-xs" id="autopilot-dashboard">
          <div className="flex items-center space-x-2 border-b border-stone-200 pb-3">
            <Navigation className="h-4 w-4 text-stone-700 rotate-45 transform" />
            <h4 className="font-mono text-xs font-bold text-stone-700 uppercase tracking-widest">
              Live Air-Telemetry
            </h4>
          </div>

          <div className="space-y-3 font-mono">
            
            {/* Speedometer */}
            <div className="rounded-xl bg-white p-3 border border-stone-200">
              <div className="text-[8px] text-stone-400 uppercase">AERO_VELOCITY</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-stone-800">
                  {Math.round(planeState.speed * 3.1)}
                </span>
                <span className="text-[9px] text-stone-400 font-medium">KTS</span>
              </div>
              
              {/* Progress gauge visual bar */}
              <div className="mt-2 h-1 w-full bg-stone-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-300"
                  style={{ width: `${(planeState.speed / 180) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Banking Indicator */}
            <div className="rounded-xl bg-white p-3 border border-stone-200">
              <div className="text-[8px] text-stone-400 uppercase">ROLL_BANKING_VECTOR</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-sm font-semibold text-stone-700">
                  {planeState.bankingAngle > 0.5 ? `Portside ${Math.round(planeState.bankingAngle)}°` : planeState.bankingAngle < -0.5 ? `Starboard ${Math.round(Math.abs(planeState.bankingAngle))}°` : 'Stabilized Auto Level'}
                </span>
                <span className="text-[10px] text-stone-500 font-bold">deg</span>
              </div>
            </div>

            {/* Altitude Indicator */}
            <div className="rounded-xl bg-white p-3 border border-stone-200">
              <div className="text-[8px] text-stone-400 uppercase">CABIN_ALTITUDE</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-base font-semibold text-stone-800">
                  {Math.round(planeState.altitude)}
                </span>
                <span className="text-[9px] text-stone-400 font-medium">FT CLIMB</span>
              </div>
            </div>

            {/* Stress G-force reading */}
            <div className="rounded-xl bg-white p-3 border border-stone-200">
              <div className="text-[8px] text-stone-400 uppercase">CENTRIFUGAL_G_FORCES</div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-sm font-bold text-stone-800">
                  {planeState.gForce.toFixed(2)} Gs
                </span>
                <span className="text-[8px] text-stone-400 font-semibold uppercase font-mono">
                  {planeState.gForce > 1.35 ? '💨 Heavy Bank' : '⚓ Neutral'}
                </span>
              </div>
            </div>

          </div>

          <div className="rounded-xl bg-stone-900 p-3 text-white">
            <div className="flex items-center space-x-1 text-[8px] font-mono uppercase tracking-widest text-amber-300">
              <Wind className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '4s' }} />
              <span>Pilot Simulator Instructions</span>
            </div>
            <p className="text-[10px] text-stone-300 font-light mt-1.5 leading-relaxed">
              Tap anywhere inside the dark tactical scanner on the left. The autopilot will calculate a sleek interception vector, bank the nose dynamically, and adjust throttle autonomously to achieve optimal taxiing flow.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
