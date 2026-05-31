import React, { useState } from 'react';
import { SEASONAL_MENU } from '../data/menu';
import { MenuItem } from '../types';
import { Sparkles, ShoppingBag, Plus, Minus, Check, HelpCircle } from 'lucide-react';

interface SeasonalMenuProps {
  onSelectItemForReservation?: (item: MenuItem) => void;
  flightItems: MenuItem[];
  setFlightItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

export default function SeasonalMenu({ onSelectItemForReservation, flightItems, setFlightItems }: SeasonalMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'brews' | 'specialties' | 'patisserie' | 'plates'>('all');
  const [activeDetailItem, setActiveDetailItem] = useState<MenuItem | null>(SEASONAL_MENU[0]);
  
  const categories = [
    { id: 'all', label: 'All Artifacts' },
    { id: 'specialties', label: 'Signature Clouds' },
    { id: 'brews', label: 'Hand Brews' },
    { id: 'patisserie', label: 'Pâtisserie' },
    { id: 'plates', label: 'Altimeter Plates' }
  ];

  const filteredMenu = selectedCategory === 'all' 
    ? SEASONAL_MENU 
    : SEASONAL_MENU.filter(item => item.category === selectedCategory);

  const toggleFlightItem = (item: MenuItem) => {
    const exists = flightItems.find(f => f.id === item.id);
    if (exists) {
      setFlightItems(flightItems.filter(f => f.id !== item.id));
    } else {
      if (flightItems.length >= 3) {
        // Limit of 3
        alert("Your Flight is at maximum capacity (3 items). Remove an item before adding another.");
        return;
      }
      setFlightItems([...flightItems, item]);
    }
  };

  const calculateFlightStats = () => {
    const total = flightItems.reduce((acc, curr) => acc + curr.price, 0);
    const caffeineScore = flightItems.reduce((acc, curr) => {
      if (curr.caffeine === 'high') return acc + 3;
      if (curr.caffeine === 'medium') return acc + 1.5;
      return acc;
    }, 0);

    let altitude = "Glider Mode";
    if (caffeineScore >= 6) altitude = "Supersonic Focus (Jetstream)";
    else if (caffeineScore >= 3) altitude = "Steady Thermal Ascent";
    else if (caffeineScore > 0) altitude = "Gentle Cruise Mode";
    else altitude = "Perfect Floating Decaf";

    return { total, altitude };
  };

  const { total: flightTotal, altitude: flightAltitude } = calculateFlightStats();

  return (
    <section className="py-12" id="seasonal-menu-section">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        
        {/* Left Aspect: The Interactive Catalog (8 Columns on Large) */}
        <div className="lg:col-span-8 space-y-8">
          <div>
            <div className="flex items-center space-x-2 text-stone-400 font-mono text-xs uppercase tracking-widest">
              <span>Artifacts / Slate</span>
              <span className="h-1 w-1 rounded-full bg-stone-300"></span>
              <span>Summer 2026 Collection</span>
            </div>
            <h2 className="mt-2 font-sans text-3xl font-light tracking-tight text-stone-900">
              The Seasonal Slate
            </h2>
            <p className="mt-2 text-sm text-stone-500 max-w-xl">
              Curated delicate flavor coordinates adjusted for late spring and high summer. Crafted with extreme clean margins, low sweetness, and natural botanicals.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2 border-b border-stone-100 pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-stone-50 text-stone-500 hover:bg-stone-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Core Grid of Items */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {filteredMenu.map((item) => {
              const isInFlight = flightItems.some(f => f.id === item.id);
              const isActiveDetail = activeDetailItem?.id === item.id;

              return (
                <div
                  key={item.id}
                  id={`menu-card-${item.id}`}
                  onClick={() => setActiveDetailItem(item)}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-300 hover:border-stone-400 ${
                    isActiveDetail 
                      ? 'border-stone-900 shadow-sm ring-1 ring-stone-950/5' 
                      : 'border-stone-150'
                  }`}
                >
                  {/* Top block (Visual Cue) */}
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-stone-400 uppercase tracking-widest">
                      {item.category}
                    </span>
                    <span className="font-sans text-sm font-medium text-stone-800">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Body Content */}
                  <h3 className="mt-3 font-sans text-base font-normal tracking-tight text-stone-900 group-hover:text-stone-950">
                    {item.name}
                  </h3>
                  
                  <p className="mt-1 line-clamp-2 text-xs text-stone-400 leading-relaxed font-light">
                    {item.description}
                  </p>

                  {/* Micro-tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="rounded-md bg-stone-50 px-2 py-0.5 text-[10px] font-medium text-stone-500 font-mono uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Quick-flight Hover Button / Status Overlay */}
                  <div className="mt-4 flex justify-between items-center pt-3 border-t border-stone-50">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-300">
                      Caffeine: <strong className="text-stone-500">{item.caffeine}</strong>
                    </span>
                    
                    <button
                      id={`add-flight-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlightItem(item);
                      }}
                      className={`flex h-7 items-center space-x-1.5 rounded-full px-3 text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
                        isInFlight 
                          ? 'bg-stone-900 text-white' 
                          : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      {isInFlight ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>In Flight</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Draft Flight</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Aspect: Double Panel (Detail View + Flight Builder) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Panel 1: Sensory Precision View */}
          {activeDetailItem && (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs" id="menu-detail-pane">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-stone-100 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-stone-500">
                  Sensory Coordinates
                </span>
                <span className="font-mono text-xs text-stone-500">
                  ID: #{activeDetailItem.id.toUpperCase()}
                </span>
              </div>

              {/* Graphic Block representational of the craft */}
              <div className={`mt-4 flex h-32 w-full flex-col justify-end rounded-xl p-4 ${activeDetailItem.imagePlaceholderColor}`}>
                <div className="font-sans text-lg font-light tracking-tight leading-6">
                  {activeDetailItem.name}
                </div>
                <div className="mt-1 font-mono text-[10px] tracking-widest uppercase opacity-75">
                  100% Aero-Grade Materials
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  {activeDetailItem.description}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-mono">
                  <div className="rounded-md bg-stone-50 p-2 border border-stone-100">
                    <span className="block text-[8px] text-stone-400 uppercase">Thermal State</span>
                    <span className="font-bold text-stone-700 capitalize">{activeDetailItem.temperature}</span>
                  </div>
                  <div className="rounded-md bg-stone-50 p-2 border border-stone-100">
                    <span className="block text-[8px] text-stone-400 uppercase">Caffeine Lift</span>
                    <span className="font-bold text-stone-700 capitalize">{activeDetailItem.caffeine}</span>
                  </div>
                </div>

                {onSelectItemForReservation && (
                  <button
                    id="reserve-table-with-item-btn"
                    onClick={() => onSelectItemForReservation(activeDetailItem)}
                    className="mt-4 flex w-full items-center justify-center space-x-2 rounded-xl bg-stone-900 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-xs transition-colors hover:bg-stone-800"
                  >
                    <span>Anchor to Table Plan</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Panel 2: Flight Boarding Card (Breakfast Flight Selection) */}
          <div className="rounded-2xl border border-stone-100 bg-stone-50 p-6" id="flight-boarding-pane">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stone-600">
                  Personal Taste Flight
                </h3>
              </div>
              <span className="font-mono text-[10px] text-stone-400">
                {flightItems.length}/3 Items
              </span>
            </div>

            {flightItems.length === 0 ? (
              <div className="mt-8 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 stroke-1 text-stone-300" />
                <p className="mt-3 text-xs font-light text-stone-400 leading-relaxed">
                  Draft a personalized flight sequence.<br />Add up to 3 custom beverages & snacks to observe calculated coordinates.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {/* Draft list */}
                <div className="space-y-2">
                  {flightItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center justify-between rounded-lg border border-stone-200 bg-white p-3"
                    >
                      <div className="flex flex-col pr-2">
                        <span className="text-xs font-medium text-stone-800 truncate max-w-[170px]">{item.name}</span>
                        <span className="font-mono text-[9px] uppercase text-stone-400 font-light">{item.category}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-medium text-stone-600">${item.price.toFixed(2)}</span>
                        <button
                          id={`remove-flight-item-${item.id}`}
                          onClick={() => setFlightItems(flightItems.filter(f => f.id !== item.id))}
                          className="rounded-md p-1 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Flight Stats Coordinates */}
                <div className="rounded-xl border border-dashed border-stone-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-400 font-light">Combined Cost:</span>
                    <span className="font-mono font-bold text-stone-800">${flightTotal.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-400 font-light">Glide Path State:</span>
                    <span className="font-mono text-stone-700 text-[10px] uppercase font-semibold">{flightAltitude}</span>
                  </div>
                </div>

                {/* Visual order check mock details */}
                <div className="bg-stone-900 rounded-xl p-3 text-white text-center">
                  <div className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">Flight Speed</div>
                  <div className="text-lg font-light mt-1 text-amber-100">Ready to Takeoff</div>
                  <p className="text-[9px] text-stone-400 font-light mt-1 px-2">
                    Show this flight voucher to your table barista for rapid preparation sequence on arrival.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
