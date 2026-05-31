import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Coffee, 
  CalendarRange, 
  Sparkles, 
  Plane, 
  Wind, 
  Gauge, 
  Activity, 
  Navigation,
  CheckCircle,
  HelpCircle,
  X,
  BookOpen,
  ShieldCheck,
  Scale,
  FileText
} from 'lucide-react';

interface BottomBarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenQuiz: () => void;
  activeReservationsCount: number;
}

type ModalTab = 'faq' | 'privacy' | 'charter';

export default function BottomBar({ 
  currentTab, 
  setCurrentTab, 
  onOpenQuiz, 
  activeReservationsCount 
}: BottomBarProps) {
  const [lastCheckTime, setLastCheckTime] = useState<string>('Normal');
  const [cabinPressure, setCabinPressure] = useState<number>(1013);
  const [turbulency, setTurbulency] = useState<string>('Smooth Cruise');
  const [speedKnots, setSpeedKnots] = useState<number>(145);
  const [showStatusTooltip, setShowStatusTooltip] = useState<boolean>(false);
  
  // New States for FAQ & Privacy Policies modal
  const [showRegulationsModal, setShowRegulationsModal] = useState<boolean>(false);
  const [activeModalTab, setActiveModalTab] = useState<ModalTab>('faq');

  // Periodic simulation of flight comfort variables
  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate minor variations
      setCabinPressure(prev => {
        const delta = (Math.random() - 0.5) * 1.5;
        const next = prev + delta;
        return Math.max(1008, Math.min(1018, Math.round(next * 10) / 10));
      });

      setSpeedKnots(prev => {
        const delta = Math.round((Math.random() - 0.5) * 4);
        const next = prev + delta;
        return Math.max(130, Math.min(160, next));
      });

      const conditions = ['Smooth Cruise', 'Light Breeze', 'Laminar Flow', 'Thermal Glide'];
      setTurbulency(conditions[Math.floor(Math.random() * conditions.length)]);
      
      const now = new Date();
      setLastCheckTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Sanctuary', icon: Compass, color: 'text-amber-600' },
    { id: 'menu', label: 'Menu', icon: Coffee, color: 'text-emerald-600' },
    { id: 'reservations', label: 'Book Gate', icon: CalendarRange, color: 'text-sky-600' },
  ];

  return (
    <>
      {/* Spacer so the bottom bar doesn't overlay and block layout content */}
      <div className="h-28 pointer-events-none" />

      <div 
        className="fixed bottom-0 inset-x-0 z-40 p-4 bg-gradient-to-t from-stone-950/25 to-transparent pointer-events-none"
        id="cockpit-bottom-bar"
      >
        <div className="mx-auto max-w-5xl pointer-events-auto">
          {/* Main Container - Framed as an Elegant Jetliner HUD Control Board */}
          <div className="relative rounded-2xl md:rounded-3xl border border-stone-800 bg-stone-900/90 backdrop-blur-xl shadow-2xl p-3 md:p-4 text-stone-100 overflow-hidden">
            
            {/* Top Border Accent Lightstrip */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-teal-500/30 via-amber-400/55 to-indigo-500/30"></div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">

              {/* Center Menu: Micro-Navigation Tabs with Interactive Hover Bounds */}
              <nav className="flex items-center justify-around w-full sm:w-auto gap-1 md:gap-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      id={`bottom-nav-${item.id}`}
                      onClick={() => setCurrentTab(item.id)}
                      className={`relative flex flex-col sm:flex-row items-center sm:space-x-2 px-3 py-1.5 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-stone-50 text-stone-900 border border-stone-200 shadow-md font-medium' 
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-850'
                      }`}
                    >
                      <Icon className={`h-4.5 w-4.5 ${isActive ? item.color : 'text-stone-400'}`} />
                      <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest mt-1 sm:mt-0 font-medium whitespace-nowrap">
                        {item.label}
                      </span>
                      {item.id === 'reservations' && activeReservationsCount > 0 && (
                        <span className="absolute -top-1 -right-1 sm:top-1/2 sm:-translate-y-1/2 sm:right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white leading-none">
                          {activeReservationsCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>


              {/* Right Column: Vibe Finder & Airport Terminal FAQ Action Block */}
              <div className="flex items-center w-full sm:w-auto justify-end gap-2">
                <button
                  id="bottom-bar-regulations-btn"
                  onClick={() => {
                    setActiveModalTab('faq');
                    setShowRegulationsModal(true);
                  }}
                  className="flex items-center justify-center space-x-1.5 rounded-xl bg-stone-800 hover:bg-stone-750 text-stone-300 hover:text-white px-3 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-wider uppercase font-semibold transition-all duration-300 border border-stone-700/60"
                  title="Terminal FAQ & Privacy Policies"
                >
                  <BookOpen className="h-3.5 w-3.5 text-stone-400" />
                  <span>Terminal Info / FAQ</span>
                </button>

                <button
                  id="bottom-bar-vibe-btn"
                  onClick={onOpenQuiz}
                  className="group flex-1 sm:flex-initial flex items-center justify-center space-x-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 px-4 py-1.5 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase font-bold transition-all duration-300 transform active:scale-95 shadow-lg shadow-amber-400/20"
                >
                  <Sparkles className="h-3.5 w-3.5 text-stone-900 animate-pulse" />
                  <span>Vibe Finder</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Fly-out Overlay Detailed Dashboard Modal (Soundless instrument display) */}
      <AnimatePresence>
        {showStatusTooltip && (
          <div 
            className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setShowStatusTooltip(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-stone-900 border border-stone-800 p-6 text-stone-100 space-y-6 shadow-2xl relative overflow-hidden"
              id="telemetry-dashboard-panel"
            >
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => setShowStatusTooltip(false)}
                  className="p-1 rounded-full bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] font-mono text-amber-400 tracking-wider uppercase flex items-center space-x-2">
                  <Navigation className="h-3 w-3 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>AEROFLITE TELEMETRY CONSOLE</span>
                </div>
                <h3 className="text-lg font-light text-white tracking-tight">Active Environmental Logs</h3>
                <p className="text-xs text-stone-400 font-light">Real-time parameters verified for Capitol Hill High-Altitude Platform.</p>
              </div>

              {/* Grid Logs */}
              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                
                <div className="bg-stone-950 rounded-2xl p-3 border border-stone-800/80">
                  <span className="text-[8px] text-stone-500 uppercase block">FLITE ALTITUDE</span>
                  <div className="text-base font-bold text-stone-200 mt-1">450 FT MSL</div>
                  <span className="text-[7px] text-amber-500/80">Continuous Stabilized GPS</span>
                </div>

                <div className="bg-stone-950 rounded-2xl p-3 border border-stone-800/80">
                  <span className="text-[8px] text-stone-500 uppercase block">BARO PRESSURE</span>
                  <div className="text-base font-bold text-emerald-400 mt-1">{cabinPressure} hPa</div>
                  <span className="text-[7px] text-stone-500">Perfect Bean Density Match</span>
                </div>

                <div className="bg-stone-950 rounded-2xl p-3 border border-stone-800/80">
                  <span className="text-[8px] text-stone-500 uppercase block">WIND VECTOR / DRIFT</span>
                  <div className="text-base font-bold text-stone-200 mt-1">{turbulency}</div>
                  <span className="text-[7px] text-stone-500">Normal Laminar Flow</span>
                </div>

                <div className="bg-stone-950 rounded-2xl p-3 border border-stone-800/80">
                  <span className="text-[8px] text-stone-500 uppercase block">AIRFLOW EXTRACTION</span>
                  <div className="text-base font-bold text-emerald-400 mt-1">99.8% Clean</div>
                  <span className="text-[7px] text-stone-500">Active EPA Carbon Filtered</span>
                </div>

              </div>

              <div className="bg-stone-950/50 rounded-2xl p-4 border border-stone-850 space-y-2">
                <div className="flex items-center space-x-2 text-[9px] font-mono tracking-wider text-stone-400 uppercase">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Cabin Environmental Security Safe</span>
                </div>
                <p className="text-[11px] text-stone-400 font-light leading-relaxed">
                  Autopilot calibrates interior air changes every 4.5 minutes. We maintain premium barometric relative density to guarantee optimal sensory notes for light-roast single origin coffees.
                </p>
              </div>

              <button
                onClick={() => setShowStatusTooltip(false)}
                className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-stone-750 font-mono text-xs text-stone-200 tracking-wider uppercase transition-all duration-300"
              >
                Close Station Console
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Terminal FAQ, Privacy Policy & Service Charter Interactive Booklet Modal */}
      <AnimatePresence>
        {showRegulationsModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setShowRegulationsModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-stone-900 border border-stone-800 text-stone-100 shadow-2xl relative overflow-hidden flex flex-col md:h-[540px]"
              id="regulations-handbook-panel"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-teal-500/40 via-amber-400/80 to-sky-500/40"></div>

              {/* Close Button */}
              <div className="absolute top-5 right-5 z-10">
                <button 
                  onClick={() => setShowRegulationsModal(false)}
                  className="p-1.5 rounded-full bg-stone-800 hover:bg-stone-700/80 text-stone-400 hover:text-stone-200 transition-colors"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Left sidebar on desktop, top bar on mobile */}
              <div className="flex flex-col md:flex-row h-full">
                
                {/* Tactical Selection Tab Sidebar */}
                <div className="w-full md:w-56 bg-stone-950/80 border-b md:border-b-0 md:border-r border-stone-800/80 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-[8px] font-mono tracking-widest text-[#FAF9F6] opacity-70">
                      <Plane className="h-3.5 w-3.5 text-amber-500" />
                      <span>TERMINAL INFO DESK</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg text-white font-light">Service Charter</h3>
                    <p className="text-[10px] text-stone-500 font-light mt-1">Official regulations and boarding answers for Aeroheart coffee-travelers.</p>
                  </div>

                  {/* Tabs Navigation */}
                  <div className="flex flex-row md:flex-col gap-1.5 mt-6 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
                    <button
                      onClick={() => setActiveModalTab('faq')}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-left font-mono text-[10px] tracking-widest uppercase transition-all whitespace-nowrap ${
                        activeModalTab === 'faq' 
                          ? 'bg-amber-400/10 text-amber-300 border border-amber-400/20' 
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/60'
                      }`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      <span>Passenger FAQs</span>
                    </button>

                    <button
                      onClick={() => setActiveModalTab('privacy')}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-left font-mono text-[10px] tracking-widest uppercase transition-all whitespace-nowrap ${
                        activeModalTab === 'privacy' 
                          ? 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/20' 
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/60'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Privacy Code</span>
                    </button>

                    <button
                      onClick={() => setActiveModalTab('charter')}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-left font-mono text-[10px] tracking-widest uppercase transition-all whitespace-nowrap ${
                        activeModalTab === 'charter' 
                          ? 'bg-sky-400/10 text-sky-300 border border-sky-400/20' 
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/60'
                      }`}
                    >
                      <Scale className="h-3.5 w-3.5" />
                      <span>Cabin Charter</span>
                    </button>
                  </div>

                  {/* Operational Terminal badge */}
                  <div className="hidden md:block border-t border-stone-850 pt-4 mt-4 text-[8px] font-mono text-stone-600 uppercase tracking-widest">
                    SYS_EST_VER: 2026.06A
                  </div>
                </div>

                {/* Right Book Content Pane */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto h-[320px] md:h-full scrollbar-thin scrollbar-thumb-stone-800">
                  
                  {activeModalTab === 'faq' && (
                    <motion.div 
                      initial={{ opacity: 0, x: 5 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      className="space-y-6"
                    >
                      <div className="border-b border-stone-800 pb-3">
                        <span className="font-mono text-[8px] text-amber-400">01 / ENQUIRY DESK</span>
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-white mt-0.5">Complimentary Terminal FAQs</h4>
                      </div>

                      <div className="space-y-5 text-xs font-light text-stone-300">
                        <div className="space-y-1.5 bg-stone-950/40 p-3 rounded-2xl border border-stone-850">
                          <h5 className="font-mono text-[10px] font-bold text-[#FAF9F6] uppercase">Q: DO I NEED A LANDING PASS TO RESERVE A CABIN?</h5>
                          <p className="leading-relaxed">No, our airport-themed lounge operates as a premium public terminal. Terrestrial travelers are welcome without restriction. However, reserving a Gate/Table in advance ensures zero departure delay.</p>
                        </div>

                        <div className="space-y-1.5 bg-stone-950/40 p-3 rounded-2xl border border-stone-850">
                          <h5 className="font-mono text-[10px] font-bold text-[#FAF9F6] uppercase">Q: WHAT IS YOUR BAROMETRIC PRESSURE CALIBRATION?</h5>
                          <p className="leading-relaxed">We maintain the cabin pressure slightly higher than Seattle sealevel (1013-1018 hPa). This reduces water boiling points to avoid scorching the micro-roasted geisha beans during dynamic vacuum extractions.</p>
                        </div>

                        <div className="space-y-1.5 bg-stone-950/40 p-3 rounded-2xl border border-stone-850">
                          <h5 className="font-mono text-[10px] font-bold text-[#FAF9F6] uppercase">Q: IS THE INT-01 CABIN WI-FI SECURED?</h5>
                          <p className="leading-relaxed">Yes, passengers in private study pods can hook into complimentary high-frequency satellite links equipped with integrated modern protocols for remote developers and travelers.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeModalTab === 'privacy' && (
                    <motion.div 
                      initial={{ opacity: 0, x: 5 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      className="space-y-6"
                    >
                      <div className="border-b border-stone-800 pb-3">
                        <span className="font-mono text-[8px] text-emerald-400">02 / CRYPTO LOGS</span>
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-white mt-0.5">Aeroheart Privacy Code</h4>
                      </div>

                      <div className="space-y-4 text-xs font-light text-stone-300 leading-relaxed">
                        <p className="font-mono text-[10px] text-stone-400">Last updated: May 31, 2026. Code Reference: SEAPRIVACY-v12</p>
                        
                        <div className="space-y-2">
                          <h5 className="font-bold text-white flex items-center gap-1.5">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                            <span>No Passive Biometric Tracking</span>
                          </h5>
                          <p className="text-stone-400 text-[11px]">We never record passenger faces, camera telemetry or eye patterns. The simulated flight path and flight radars run fully on local memory state buffers inside your sandbox.</p>
                        </div>

                        <div className="space-y-2 pt-2">
                          <h5 className="font-bold text-white flex items-center gap-1.5">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Encrypted Reservation Credentials</span>
                          </h5>
                          <p className="text-stone-400 text-[11px]">All table booking data, cabin requests, and contact schedules are encrypted locally. We do not sell passenger contact records to airline marketing syndicates.</p>
                        </div>

                        <div className="space-y-2 pt-2">
                          <h5 className="font-bold text-white flex items-center gap-1.5">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Cookies & Session Security</span>
                          </h5>
                          <p className="text-stone-400 text-[11px]">Cookies are limited purely to basic persistence of your cabin list state. You can clear your dashboard logs instantly by wiping your temporary explorer cookies.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeModalTab === 'charter' && (
                    <motion.div 
                      initial={{ opacity: 0, x: 5 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      className="space-y-6"
                    >
                      <div className="border-b border-stone-800 pb-3">
                        <span className="font-mono text-[8px] text-sky-400">03 / LEVEL SERVICE</span>
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-white mt-0.5">Passenger Bill of Rights</h4>
                      </div>

                      <div className="space-y-4 text-xs font-light text-stone-300 leading-relaxed">
                        <div className="bg-stone-950/60 p-4 rounded-2xl border border-stone-850 space-y-3">
                          <div className="font-mono text-[11px] font-bold text-white flex justify-between">
                            <span>REG-87 / POD COMFORT ACT</span>
                            <span className="text-sky-400">SECURE APPROVED</span>
                          </div>
                          <p className="text-[11px] text-stone-400">Coffee travelers maintain full sovereignty over their pod soundscapes. Noise cancellation shields are equipped in every workspace to guarantee silent flight simulation patterns.</p>
                        </div>

                        <div className="space-y-2">
                          <h5 className="font-bold text-[#FAF9F6]">Flexible Rerouting Charter</h5>
                          <p className="text-stone-400 text-[11px]">Dynamic reservation times can be pushed back or updated up to 120 minutes prior to table departure. Rerouting can be requested self-service via the Interactive Gate Book.</p>
                        </div>

                        <div className="space-y-2 pt-2">
                          <h5 className="font-bold text-[#FAF9F6]">Assisted Cabin Animals</h5>
                          <p className="text-stone-400 text-[11px]">Certified flight animals can board all central tiers and coffee stations. Hydration bowls and air filtration spaces are set up near the central bar deck.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </div>
              </div>

              {/* Bottom status bar in modal */}
              <div className="bg-stone-950 px-6 py-4 border-t border-stone-800 flex justify-between items-center text-[9px] font-mono text-stone-500">
                <span>SEATTLE INTERNATIONAL COFFEE AUTHORITY</span>
                <span className="text-amber-400 font-bold">● ONLINE ASSISTANCE STATUS</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
