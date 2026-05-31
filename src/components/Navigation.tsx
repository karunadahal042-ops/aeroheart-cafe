import React from 'react';
import { Compass, Coffee, CalendarRange, Sparkles, Navigation as NavIcon } from 'lucide-react';

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenQuiz: () => void;
  activeReservationsCount: number;
}

export default function Navigation({ currentTab, setCurrentTab, onOpenQuiz, activeReservationsCount }: NavigationProps) {
  const links = [
    { id: 'home', label: 'Sanctuary', icon: Compass },
    { id: 'menu', label: 'Seasonal Menu', icon: Coffee },
    { id: 'reservations', label: 'Reservations', icon: CalendarRange },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentTab('home')} 
          className="flex cursor-pointer items-center space-x-3 transition-opacity hover:opacity-90"
          id="brand-logo"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-white">
            <NavIcon className="h-4.5 w-4.5 rotate-45 transform text-amber-100" />
            <span className="absolute -right-0.5 -bottom-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white shadow-sm">
              ♥
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-sm font-semibold tracking-widest uppercase text-stone-900">
              AEROHEART
            </span>
            <span className="font-mono text-[9px] tracking-widest text-stone-400 uppercase leading-[7px]">
              c a f e &bull; s a n c t u a r y
            </span>
          </div>
        </div>

        {/* Center navigation */}
        <nav className="hidden md:flex space-x-8">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                id={`nav-${link.id}`}
                onClick={() => setCurrentTab(link.id)}
                className={`relative flex items-center space-x-2 py-2 text-xs font-medium uppercase tracking-widest transition-all duration-300 hover:text-stone-900 ${
                  isActive ? 'text-stone-900' : 'text-stone-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
                {link.id === 'reservations' && activeReservationsCount > 0 && (
                  <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-stone-900 text-[9px] text-white">
                    {activeReservationsCount}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-stone-900" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center space-x-3">
          <button
            id="vibe-finder-btn"
            onClick={onOpenQuiz}
            className="group flex items-center space-x-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-stone-600 transition-all duration-300 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-900"
          >
            <Sparkles className="h-3.5 w-3.5 text-stone-400 transition-colors group-hover:text-amber-500" />
            <span>Vibe Finder</span>
          </button>

          {/* Mobile indicator count only */}
          {activeReservationsCount > 0 && (
            <button
              onClick={() => setCurrentTab('reservations')}
              className="flex md:hidden h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-xs text-white"
            >
              {activeReservationsCount}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
