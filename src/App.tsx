import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import SeasonalMenu from './components/SeasonalMenu';
import ReservationSystem from './components/ReservationSystem';
import AtmosphereTracker from './components/AtmosphereTracker';
import AviationMotion from './components/AviationMotion';
import VibeMatcher from './components/VibeMatcher';
import BottomBar from './components/BottomBar';
import { MenuItem, TableType, Reservation } from './types';
import { Plane, Compass, Heart, ArrowRight, ShieldCheck, Instagram, Twitter, Anchor, Wind, Sparkles } from 'lucide-react';

import heroBannerImage from './assets/images/altitude_sky_deck_1780227379473.png';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isVibeOpen, setIsVibeOpen] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [flightItems, setFlightItems] = useState<MenuItem[]>([]);
  
  // Storing recommended values from Vibe Quiz
  const [selectedTableFromVibe, setSelectedTableFromVibe] = useState<string | null>(null);
  const [selectedItemFromVibe, setSelectedItemFromVibe] = useState<MenuItem | null>(null);

  // Load and save reservations via LocalStorage safely
  useEffect(() => {
    const saved = localStorage.getItem('aeroheart_reservations');
    if (saved) {
      try {
        setReservations(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading saved reservations", e);
      }
    } else {
      // Default placeholder reservation to show beautiful functionality
      const defaults: Reservation[] = [
        {
          id: 'RES-ALPHA-777',
          name: 'Amelia Aerhart',
          email: 'karunadahal042@gmail.com',
          phone: '+1 (555) 747-0101',
          date: '2026-06-01',
          timeSlot: '11:00 AM',
          guestsCount: 2,
          tableId: 't1',
          specialRequests: 'Would love to sample the Aeroheart Nitro Mist flight.',
          createdAt: new Date().toISOString()
        }
      ];
      setReservations(defaults);
      localStorage.setItem('aeroheart_reservations', JSON.stringify(defaults));
    }
  }, []);

  const handleCreateReservation = (newRes: Reservation) => {
    const updated = [newRes, ...reservations];
    setReservations(updated);
    localStorage.setItem('aeroheart_reservations', JSON.stringify(updated));
  };

  const handleCancelReservation = (id: string) => {
    const updated = reservations.filter(r => r.id !== id);
    setReservations(updated);
    localStorage.setItem('aeroheart_reservations', JSON.stringify(updated));
  };

  const handleApplyVibeRecommendation = (tableType: TableType, recommendedItem: MenuItem) => {
    setSelectedTableFromVibe(tableType);
    setSelectedItemFromVibe(recommendedItem);
    
    // Auto add recommended item to taste flight if not already added
    if (!flightItems.some(f => f.id === recommendedItem.id)) {
      if (flightItems.length < 3) {
        setFlightItems([...flightItems, recommendedItem]);
      }
    }

    // Switch view immediately to reservations!
    setCurrentTab('reservations');
  };

  const clearVibeSelections = () => {
    setSelectedTableFromVibe(null);
    setSelectedItemFromVibe(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] selection:bg-stone-900 selection:text-white" id="app-root">
      
      {/* Navigation Top Header */}
      <Navigation 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onOpenQuiz={() => setIsVibeOpen(true)}
        activeReservationsCount={reservations.length}
      />

      {/* Main Container Content */}
      <main className="flex-grow mx-auto w-full max-w-7xl px-6 py-6 md:py-10 space-y-16">
        
        {/* VIEW 1: HOME (THE SANCTUARY GARDEN & CORE VALUES) */}
        {currentTab === 'home' && (
          <div className="space-y-16 animate-in fade-in duration-500">
            
            {/* TOP OPEN-SPACE AIRPORT THEMED HERO BANNER */}
            <section className="space-y-8" id="hero-panel">
              {/* Grand Panoramic Airport Terminal Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-stone-200 bg-stone-900 shadow-md group">
                {/* Widescreen Image Render */}
                <div className="relative w-full h-[280px] sm:h-[380px] md:h-[460px] overflow-hidden">
                  <img 
                    src={heroBannerImage} 
                    alt="Aeroheart Airport Terminal Coffee Sanctuary" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90 transition-all duration-1000 group-hover:scale-[1.02] filter saturate-[0.85] contrast-[1.05]"
                  />
                  {/* Glass tint gradient overlays representing grand airport hangar windows */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/35 to-stone-950/20"></div>
                  
                  {/* Airport Structural Gridlines representation */}
                  <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-10">
                    <div className="border-r border-white"></div>
                    <div className="border-r border-white"></div>
                    <div className="border-r border-white"></div>
                    <div></div>
                  </div>
                </div>

                {/* Overlaid Airport Terminal Telemetry & HUD */}
                <div className="absolute inset-x-0 top-0 p-6 flex justify-between items-start pointer-events-none">
                  {/* Gate Coordinates Badge */}
                  <div className="flex items-center space-x-3 bg-stone-950/75 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#FAF9F6]">
                      GATE DECK 14-B &bull; SEATTLE INTL (SEA)
                    </span>
                  </div>

                  {/* Flight Status Terminal Panel */}
                  <div className="hidden sm:flex flex-col items-end bg-stone-950/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-right">
                    <span className="font-mono text-[8px] text-stone-400 uppercase tracking-widest leading-[7px]">DEPARTURE TIME</span>
                    <span className="font-mono text-[10px] text-amber-200 mt-1 font-bold">11:19:44 UTC &bull; ON-TIME</span>
                  </div>
                </div>

                {/* Overlaid Bottom Departure Board Title Cards */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 pointer-events-none">
                  <div className="space-y-2 max-w-xl">
                    <div className="inline-flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xs px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-amber-100">
                      <Wind className="h-3 w-3 text-amber-300" />
                      <span>DEPARTING DAILY TO HIGHER EXTRACTION PLATFORMS</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extralight tracking-tight text-white leading-tight">
                      Aeroheart <span className="font-normal italic text-amber-100">Terminal</span> Coffee Lounge.
                    </h1>
                  </div>

                  {/* Solitary Minimal Gate Boarding Ticket */}
                  <div className="bg-amber-100 text-stone-900 px-5 py-3 rounded-2xl flex flex-col justify-between w-64 border border-amber-200 shadow-md">
                    <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-stone-500 uppercase">
                      <span>STATUS</span>
                      <span>DESTINATION</span>
                    </div>
                    <div className="flex justify-between items-baseline mt-1">
                      <span className="font-mono text-xs font-bold text-emerald-800">BOARDING NOW</span>
                      <span className="font-sans text-sm font-semibold tracking-wide uppercase">FLIGHT CLOUD 9</span>
                    </div>
                    <div className="mt-2 border-t border-dashed border-stone-300 pt-2 flex justify-between items-center text-[9px] font-mono text-stone-600">
                      <span>CABIN ASSIGNED: 1A</span>
                      <span>LOAD RANGE: FREE</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Typography & Passenger Action Lounge */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left side text definition */}
                <div className="lg:col-span-8 space-y-4">
                  <h2 className="font-display text-2xl font-light text-stone-800 leading-snug">
                    Architectural flight parameters meet high-altitude single source micro-roasts. Inspired by mid-century airport design and clean continental typography.
                  </h2>
                  <p className="text-stone-500 text-sm leading-relaxed max-w-2xl font-light">
                    Aeroheart operates as a spacious public station. Designed for transitionary intellectual focus, featuring double-altitude custom air circulation filters, vacuum extractors, custom wood furniture layout, and a simulated flight scheduler for private cabin reservations.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      id="hero-reserve-btn"
                      onClick={() => setCurrentTab('reservations')}
                      className="group rounded-2xl bg-stone-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-stone-800 flex items-center justify-center space-x-2"
                    >
                      <span>Secure Table Reservation</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    
                    <button
                      id="hero-menu-btn"
                      onClick={() => setCurrentTab('menu')}
                      className="rounded-2xl border border-stone-200 bg-stone-50 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-stone-600 transition-colors hover:bg-stone-100/50 text-center"
                    >
                      Explore Summer menu Selection
                    </button>
                  </div>
                </div>

                {/* Right side compass gauge */}
                <div className="lg:col-span-4 rounded-3xl border border-stone-200 bg-white p-5 flex items-center justify-between shadow-xs">
                  <div className="space-y-1 pr-4">
                    <span className="font-mono text-[8px] uppercase text-stone-400">NAVIGATION GAUGE</span>
                    <h4 className="font-sans text-xs font-bold text-stone-700 uppercase tracking-wider">Compass Course</h4>
                    <p className="text-[10px] text-stone-400 font-light mt-1 lead-tight">True North adjustment keeps our coffee beans rested in complete climate security.</p>
                  </div>
                  
                  <div className="relative h-18 w-18 rounded-full border border-stone-200 p-2 flex items-center justify-center animate-spin flex-shrink-0" style={{ animationDuration: '40s' }}>
                    <Compass className="h-10 w-10 text-stone-400 stroke-1" />
                    <div className="absolute h-1.5 w-1.5 rounded-full bg-red-400"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* THREE COLUMN GRID - MINIMALIST PHILOSOPHY */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8" id="philosophy-grid">
              
              <div className="space-y-3 p-2">
                <span className="font-mono text-xs text-amber-600 font-semibold">[ 01 / CRAFT ]</span>
                <h3 className="font-sans text-base font-medium text-stone-800">Precision Vacuum Siphon</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  Every batch is extraction-monitored. We target exactly 1.3 Bar of continuous pressure using filtered volcanic spring water to prevent bitter notes.
                </p>
              </div>

              <div className="space-y-3 p-2">
                <span className="font-mono text-xs text-purple-600 font-semibold">[ 02 / SPACE ]</span>
                <h3 className="font-sans text-base font-medium text-stone-800">Quiet Silent Cabins</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  Choose between architectural window booths with natural southern exposure, high focus single desks at the Brew-Bar, or open-air leafy pergolas on our Terrace.
                </p>
              </div>

              <div className="space-y-3 p-2">
                <span className="font-mono text-xs text-emerald-600 font-semibold">[ 03 / SEASONS ]</span>
                <h3 className="font-sans text-base font-medium text-stone-800">Clean Botanical Palate</h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  Our raw elements are organic peach infusions, local lavender, blue cornflowers, and high-altitude beans sourced via carbon-offset transport.
                </p>
              </div>

            </section>

            {/* LIVE BAROMETER & ATMOSPHERE LOGS */}
            <AtmosphereTracker />

            {/* FLIGHT INTERACTIVE AUTOPILOT RADAR */}
            <AviationMotion />

            {/* PROMOTIONAL VALUE BLOCK WITH ACTION */}
            <section className="rounded-3xl bg-amber-50/40 border border-amber-100/50 p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="value-promo">
              <div className="md:col-span-8 space-y-3">
                <div className="flex items-center space-x-1.5 font-mono text-[10px] text-amber-800 uppercase tracking-wider">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>Unsure where to anchor?</span>
                </div>
                <h3 className="font-sans text-xl font-normal text-stone-900 tracking-tight">
                  Calibrate your sensory coordinates using our Vibe Finder
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed font-light">
                  Take a 30-second atmospheric quiz. Our system will calculate your mood level, recommended summer menu items, and ideal cabin floor table to reserve automatically.
                </p>
              </div>
              <div className="md:col-span-4 text-left md:text-right">
                <button
                  id="promo-vibe-match-btn"
                  onClick={() => setIsVibeOpen(true)}
                  className="rounded-2xl bg-stone-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-xs transition-colors hover:bg-stone-800"
                >
                  Find My Vibe Coordinates
                </button>
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: SEASONAL MENU */}
        {currentTab === 'menu' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            <SeasonalMenu 
              onSelectItemForReservation={(item) => {
                setSelectedItemFromVibe(item);
                setCurrentTab('reservations');
              }}
              flightItems={flightItems}
              setFlightItems={setFlightItems}
            />
          </div>
        )}

        {/* VIEW 3: ONLINE RESERVATIONS */}
        {currentTab === 'reservations' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            <ReservationSystem 
              reservations={reservations}
              onCreateReservation={handleCreateReservation}
              onCancelReservation={handleCancelReservation}
              selectedTableFromVibe={selectedTableFromVibe}
              selectedItemFromVibe={selectedItemFromVibe}
              clearVibeSelections={clearVibeSelections}
            />
          </div>
        )}

      </main>

      {/* FOOTER BAR */}
      <footer className="mt-auto border-t border-stone-200 bg-white py-12 px-6" id="app-footer">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="font-sans text-sm font-bold tracking-widest uppercase text-stone-800">Aeroheart Cafe</span>
            </div>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Airy spatial layouts, clean lines, and high precision extraction. A sanctuary for intellectual work and tranquil coffee tasting.
            </p>
            <div className="flex space-x-3 text-stone-400">
              <Instagram className="h-4.5 w-4.5 hover:text-stone-700 transition-colors" />
              <Twitter className="h-4.5 w-4.5 hover:text-stone-700 transition-colors" />
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-stone-400">Coordinates</h4>
            <div className="text-xs text-stone-500 font-light space-y-1">
              <p>Elevation: 450ft MSL</p>
              <p>47.6062° N, 122.3321° W</p>
              <p>Capitol Hill, Seattle, WA</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-stone-400">Station Times</h4>
            <div className="text-xs text-stone-500 font-light space-y-1">
              <p>Daily Cruise: 07:00 AM - 09:00 PM</p>
              <p>Night Descent Flights: Fri-Sat till 11:00 PM</p>
              <p>Reservation Desk: Always Active Online</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-[9px] uppercase tracking-widest text-stone-400">Cabin Standard</h4>
            <div className="flex items-center space-x-1.5 text-[10px] text-stone-400 font-mono uppercase bg-stone-50 p-2.5 rounded-lg border border-stone-100">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>EPA Clean-Air Filtered</span>
            </div>
          </div>

        </div>

        <div className="mx-auto max-w-7xl mt-8 pt-8 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between text-[10px] text-stone-400 font-mono">
          <span>&copy; {new Date().getFullYear()} Aeroheart Cafe Corporation. All gates cleared.</span>
          <span className="flex items-center space-x-1 mt-2 sm:mt-0">
            <Heart className="h-3 w-3 text-red-500" />
            <span>Designed with complete warm-minimalism.</span>
          </span>
        </div>
      </footer>

      {/* BOTTOM BAR INSTRUMENT PANEL */}
      <BottomBar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenQuiz={() => setIsVibeOpen(true)}
        activeReservationsCount={reservations.length}
      />

      {/* VIBE MATCH PERSONALITY QUIZ MODAL */}
      {isVibeOpen && (
        <VibeMatcher 
          onClose={() => setIsVibeOpen(false)}
          onApplyRecommendation={handleApplyVibeRecommendation}
        />
      )}

    </div>
  );
}
