import React, { useState, useEffect } from 'react';
import { CAFE_TABLES } from '../data/menu';
import { Table, Reservation, MenuItem, TableType } from '../types';
import { Calendar, User, Mail, Phone, CalendarCheck2, Trash2, MapPin, Coffee, Ticket, Sparkles, ArrowRight, CornerDownRight } from 'lucide-react';

interface ReservationSystemProps {
  reservations: Reservation[];
  onCreateReservation: (reservation: Reservation) => void;
  onCancelReservation: (id: string) => void;
  selectedTableFromVibe: string | null;
  selectedItemFromVibe: MenuItem | null;
  clearVibeSelections: () => void;
}

export default function ReservationSystem({
  reservations,
  onCreateReservation,
  onCancelReservation,
  selectedTableFromVibe,
  selectedItemFromVibe,
  clearVibeSelections
}: ReservationSystemProps) {
  
  // Interactive Floor Map & Reservation State
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '2026-06-01', // defaults to tomorrow (May 31 is current date)
    timeSlot: '10:00 AM',
    guestsCount: 2,
    specialRequests: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'make' | 'manage'>('make');
  const [mapScale, setMapScale] = useState(1);

  // Apply Vibe recommendation selections if any exist
  useEffect(() => {
    if (selectedTableFromVibe) {
      // Find a table of that type
      const suitableTable = CAFE_TABLES.find(t => t.type === selectedTableFromVibe && t.isAvailable);
      if (suitableTable) {
        setSelectedTableId(suitableTable.id);
        setFormData(prev => ({ ...prev, guestsCount: Math.min(prev.guestsCount, suitableTable.capacity) }));
      }
    }
    if (selectedItemFromVibe) {
      setFormData(prev => {
        const addedRequest = prev.specialRequests.includes(selectedItemFromVibe.name) 
          ? prev.specialRequests 
          : `${prev.specialRequests ? prev.specialRequests + ', ' : ''}Interested in tasting the recommended ${selectedItemFromVibe.name}`;
        return {
          ...prev,
          specialRequests: addedRequest
        };
      });
    }
  }, [selectedTableFromVibe, selectedItemFromVibe]);

  const availableSlots = [
    '08:00 AM', '09:30 AM', '11:00 AM', '12:30 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM', '08:00 PM'
  ];

  const handleTableSelect = (table: Table) => {
    setSelectedTableId(table.id);
    // adjust guest count if it exceeds table capacity
    if (formData.guestsCount > table.capacity) {
      setFormData(prev => ({ ...prev, guestsCount: table.capacity }));
    }
  };

  const selectedTable = CAFE_TABLES.find(t => t.id === selectedTableId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId) {
      alert("Please select a table on the floor map first.");
      return;
    }

    const newReservation: Reservation = {
      id: 'res-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      timeSlot: formData.timeSlot,
      guestsCount: formData.guestsCount,
      tableId: selectedTableId,
      specialRequests: formData.specialRequests,
      createdAt: new Date().toISOString()
    };

    onCreateReservation(newReservation);
    setLastSubmittedId(newReservation.id);
    setFormSubmitted(true);
    clearVibeSelections();
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '2026-06-01',
      timeSlot: '10:00 AM',
      guestsCount: 2,
      specialRequests: ''
    });
    setSelectedTableId(null);
    setFormSubmitted(false);
    setLastSubmittedId(null);
  };

  // Helper count of seats matching user select
  const getTableColor = (table: Table) => {
    const isSelected = selectedTableId === table.id;
    if (isSelected) return 'bg-stone-900 text-white border-stone-900 shadow-md ring-2 ring-amber-100 scale-[1.04]';
    
    switch (table.type) {
      case 'window-booth':
        return 'bg-amber-50 text-amber-900 border-amber-200/60 hover:border-stone-900 hover:bg-amber-100/40';
      case 'terrace':
        return 'bg-emerald-50 text-emerald-900 border-emerald-200/60 hover:border-stone-900 hover:bg-emerald-100/40';
      case 'cozy-corner':
        return 'bg-purple-50 text-purple-900 border-purple-200/60 hover:border-stone-900 hover:bg-purple-100/40';
      case 'bar-counter':
        return 'bg-indigo-50 text-indigo-900 border-indigo-200/60 hover:border-stone-900 hover:bg-indigo-100/40';
      default:
        return 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-950';
    }
  };

  const getTableTypeLabel = (type: TableType) => {
    switch (type) {
      case 'window-booth': return 'Window Cabin';
      case 'terrace': return 'Aviator Terrace';
      case 'cozy-corner': return 'Hearth Corner';
      case 'bar-counter': return 'Pour-Over Bar';
    }
  };

  return (
    <div className="py-8" id="reservation-container">
      {/* Selector Subhead Buttons */}
      <div className="flex justify-between items-center border-b border-stone-150 pb-4 mb-8">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-stone-400">Online Scheduler</span>
          <h2 className="mt-1 font-sans text-2xl font-light text-stone-900">Table Reservations</h2>
        </div>
        <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
          <button
            id="tab-make-reservation"
            onClick={() => setActiveTab('make')}
            className={`rounded-lg px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'make' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
            }`}
          >
            Schedule Slot
          </button>
          <button
            id="tab-manage-reservation"
            onClick={() => setActiveTab('manage')}
            className={`relative rounded-lg px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'manage' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'
            }`}
          >
            My Boarding Passes
            {reservations.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-stone-900 text-[8px] font-bold text-white ring-2 ring-white">
                {reservations.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTab === 'make' ? (
        <div>
          {!formSubmitted ? (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              
              {/* Floor Map Selector (7 columns) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-sans text-sm font-medium text-stone-800">
                      Step 1: Choose Seat Location
                    </h3>
                    <p className="text-xs text-stone-400 font-light mt-0.5">
                      Select any highlighted zone on our internal cabin diagram to capture coordinates.
                    </p>
                  </div>
                  
                  {/* Legend keys */}
                  <div className="flex flex-wrap gap-2 text-[8px] font-mono uppercase tracking-wider">
                    <span className="flex items-center space-x-1"><span className="h-2 w-2 rounded-full bg-amber-200"></span> <span>Window</span></span>
                    <span className="flex items-center space-x-1"><span className="h-2 w-2 rounded-full bg-emerald-200"></span> <span>Terrace</span></span>
                    <span className="flex items-center space-x-1"><span className="h-2 w-2 rounded-full bg-purple-200"></span> <span>Corner</span></span>
                    <span className="flex items-center space-x-1"><span className="h-2 w-2 rounded-full bg-indigo-200"></span> <span>Brew-Bar</span></span>
                  </div>
                </div>

                {/* Simulated Floor Map Canvas Grid */}
                <div className="relative aspect-video w-full rounded-3xl border border-stone-200/80 bg-stone-50/50 p-6 overflow-hidden select-none" id="floor-map-canvas">
                  <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none opacity-[0.03]">
                    {Array.from({ length: 72 }).map((_, i) => (
                      <div key={i} className="border-r border-b border-stone-900"></div>
                    ))}
                  </div>

                  {/* Entrance Cues */}
                  <div className="absolute top-1/2 left-3 -translate-y-1/2 writing-mode-vertical text-[8px] font-mono tracking-widest text-stone-300 uppercase">
                    &larr; MAIN ENTRANCE
                  </div>
                  <div className="absolute right-3 top-12 text-[8px] font-mono tracking-widest text-stone-300 uppercase text-right">
                    ROASTING ROOM &rarr;
                  </div>

                  {/* Visual Center Brew Bar Representation */}
                  <div className="absolute left-[38%] top-[45%] h-8 w-[28%] rounded-lg border border-stone-200/80 bg-white/60 backdrop-blur-xs flex items-center justify-center text-[9px] font-mono tracking-widest text-stone-400">
                    BREW BAR AREA
                  </div>

                  {/* Render interactive tables */}
                  {CAFE_TABLES.map((table) => {
                    const isSelected = selectedTableId === table.id;
                    return (
                      <button
                        key={table.id}
                        id={`map-table-${table.id}`}
                        onClick={() => handleTableSelect(table)}
                        className={`absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-2xl border px-3 py-2 text-center transition-all duration-300 ${getTableColor(
                          table
                        )}`}
                        style={{ left: `${table.position.x}%`, top: `${table.position.y}%` }}
                      >
                        <span className="font-sans text-[10px] font-medium tracking-tight">T-{table.id.replace('t', '')}</span>
                        <span className="font-mono text-[7px] opacity-75 mt-0.5 uppercase tracking-wide">
                          Cap: {table.capacity}
                        </span>

                        {/* Little circles for chairs around table */}
                        <div className="absolute -inset-1 pointer-events-none flex items-center justify-between">
                          <span className={`h-1.5 w-1.5 rounded-full border border-stone-300/60 bg-white transition-opacity ${isSelected ? 'opacity-100 ring-1 ring-amber-400' : 'opacity-40'}`}></span>
                          <span className={`h-1.5 w-1.5 rounded-full border border-stone-300/60 bg-white transition-opacity ${isSelected ? 'opacity-100 ring-1 ring-amber-400' : 'opacity-40'}`}></span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Table details and instructions overlay */}
                {selectedTable ? (
                  <div className="rounded-2xl border border-stone-150 bg-white p-4 flex items-start space-x-3" id="table-selection-detail">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white">
                      <MapPin className="h-4.5 w-4.5 text-amber-100" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-stone-800">{selectedTable.name}</h4>
                        <span className="font-mono text-[9px] uppercase bg-stone-100 px-2.5 py-0.5 rounded-full text-stone-500">
                          {getTableTypeLabel(selectedTable.type)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-stone-400 leading-relaxed font-light">
                        {selectedTable.description}
                      </p>
                      <div className="mt-2 text-[10px] font-mono text-amber-600 font-bold flex items-center space-x-1">
                        <Sparkles className="h-3 w-3" />
                        <span>Maximum space: up to {selectedTable.capacity} guests.</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50/50 p-6 text-center text-xs text-stone-400">
                    💡 Click on one of the colored tables above to secure your reservation coordinates.
                  </div>
                )}
              </div>

              {/* Reservation Formulation (5 columns) */}
              <div className="lg:col-span-5 border border-stone-150 rounded-3xl bg-white p-6 shadow-xs" id="reservation-form-pane">
                <h3 className="font-sans text-sm font-medium text-stone-800 mb-4 flex items-center space-x-1">
                  <span>Step 2: Enter Flight Details</span>
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                      <input
                        type="text"
                        required
                        placeholder="Amelia Earhart"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-stone-200 py-2.5 pl-9 pr-4 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                        <input
                          type="email"
                          required
                          placeholder="amelia@aero.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl border border-stone-200 py-2.5 pl-9 pr-4 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 747-1937"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-stone-200 py-2.5 pl-9 pr-4 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date & Time Slot Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                        <input
                          type="date"
                          required
                          min="2026-05-31"
                          max="2026-08-31" // limit range for seasonal campaign 
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full rounded-xl border border-stone-200 py-2.5 pl-9 pr-4 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                        Boarding Time
                      </label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full rounded-xl border border-stone-200 py-2.5 px-3 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                      >
                        {availableSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guests and seating selection constraints */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                      Guest Cargo Count
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={selectedTable ? selectedTable.capacity : 6}
                      value={formData.guestsCount}
                      onChange={(e) => setFormData({ ...formData, guestsCount: Math.max(1, parseInt(e.target.value) || 1) })}
                      className="w-full rounded-xl border border-stone-200 py-2.5 px-3 text-xs shadow-xs focus:border-stone-900 focus:outline-none"
                    />
                    {selectedTable && (
                      <span className="text-[10px] text-stone-400 block mt-1 font-light">
                        Guests count capped at table capacity limit ({selectedTable.capacity}).
                      </span>
                    )}
                  </div>

                  {/* Special preferences */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 mb-1">
                      Special Cabin Coordinates / Dietary Requests
                    </label>
                    <textarea
                      placeholder="E.g. gluten-free wishes, espresso flight pairing preference, quiet side..."
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full rounded-xl border border-stone-200 p-3 text-xs shadow-xs focus:border-stone-900 focus:outline-none h-16 resize-none"
                    />
                  </div>

                  {/* Launch flight button */}
                  <button
                    id="submit-reservation-btn"
                    type="submit"
                    className="w-full rounded-2xl bg-stone-900 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-colors hover:bg-stone-800 flex items-center justify-center space-x-2"
                  >
                    <CalendarCheck2 className="h-4 w-4 text-amber-200" />
                    <span>File Safe Boarding Plan</span>
                  </button>

                  {!selectedTableId && (
                    <p className="text-[10px] text-red-500 text-center font-mono mt-1 font-semibold animate-pulse">
                      * Please select a physical table on the left chart first.
                    </p>
                  )}
                </form>
              </div>

            </div>
          ) : (
            /* Success Receipt Display */
            <div className="max-w-md mx-auto text-center py-8" id="reservation-success-pane">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mb-4 animate-bounce">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-sans text-xl font-normal text-stone-900">
                Boarding Plan Successfully Filed
              </h3>
              <p className="text-xs text-stone-400 mt-1 max-w-sm mx-auto font-light">
                Your flight credentials are locked into coordinates. A digital confirmation passport barcode has been simulated.
              </p>

              {/* Digital Card Pass */}
              <div className="mt-8 rounded-3xl bg-amber-50/55 border border-amber-200/60 p-6 text-left relative overflow-hidden font-mono shadow-xs">
                {/* Visual Aviation Details */}
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 opacity-10 select-none">
                  <Coffee className="h-44 w-44" />
                </div>

                <div className="flex justify-between border-b border-dashed border-amber-200 pb-3">
                  <div>
                    <div className="text-[8px] text-amber-700 uppercase">Boarding Code</div>
                    <div className="text-xs font-bold text-stone-800">{lastSubmittedId}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] text-amber-700 uppercase">Status</div>
                    <div className="text-[10px] font-bold text-emerald-700 uppercase">CLEARED</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 text-[10px]">
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Passenger</span>
                    <strong className="text-stone-800">{formData.name}</strong>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Table Assigned</span>
                    <strong className="text-stone-800">#{selectedTableId?.toUpperCase()}</strong>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Arrival Date</span>
                    <strong className="text-stone-800">{formData.date}</strong>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Local Time</span>
                    <strong className="text-stone-800">{formData.timeSlot}</strong>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Cargo Load</span>
                    <strong className="text-stone-800">{formData.guestsCount} Guests</strong>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase">Special Note</span>
                    <strong className="text-stone-800 truncate block max-w-[150px]">{formData.specialRequests || 'None'}</strong>
                  </div>
                </div>

                {/* Simulated barcode */}
                <div className="mt-6 border-t border-dashed border-amber-200 pt-4 flex flex-col items-center">
                  <div className="w-full h-8 bg-stone-900 rounded-sm flex items-center justify-between px-3 text-white overflow-hidden text-[7px] tracking-[6px] select-none font-sans">
                    ||||| | ||||| || |||||| ||| |||| | |||||| ||||
                  </div>
                  <span className="text-[8px] text-amber-700 mt-2">PRESENT PASS FOR CABIN GATE ACCESS</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  id="make-another-reservation-btn"
                  onClick={handleResetForm}
                  className="rounded-xl bg-stone-900 px-6 py-2.5 text-xs font-semibold text-white uppercase tracking-widest hover:bg-stone-800"
                >
                  Book Another Table
                </button>
                <button
                  id="view-passes-btn"
                  onClick={() => setActiveTab('manage')}
                  className="rounded-xl border border-stone-200 bg-white px-6 py-2.5 text-xs text-stone-600 uppercase tracking-widest hover:bg-stone-50"
                >
                  View Active Passes
                </button>
              </div>

            </div>
          )}
        </div>
      ) : (
        /* MANAGE RESERVATIONS VIEW */
        <div className="space-y-6" id="boarding-pass-manager">
          {reservations.length === 0 ? (
            <div className="text-center py-12 rounded-3xl border border-dashed border-stone-200 bg-stone-50/50">
              <Ticket className="mx-auto h-12 w-12 stroke-1 text-stone-300" />
              <h3 className="mt-4 font-sans text-sm font-medium text-stone-700">No Reserved Passes</h3>
              <p className="mt-1 text-xs text-stone-400 font-light">
                Use the Schedule Slot mode above to reserve your physical table coordinates.
              </p>
              <button
                id="no-passes-switch-make-btn"
                onClick={() => setActiveTab('make')}
                className="mt-4 inline-flex items-center space-x-2 rounded-xl bg-stone-900 px-5 py-2 text-xs font-semibold text-white uppercase tracking-widest hover:bg-stone-800"
              >
                <span>Book A Table Now</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reservations.map((res) => {
                const associatedTable = CAFE_TABLES.find(t => t.id === res.tableId);
                return (
                  <div 
                    key={res.id} 
                    id={`ticket-pass-${res.id}`}
                    className="rounded-3xl border border-stone-200 bg-white p-5 space-y-4 hover:border-stone-400 transition-colors relative group shadow-xs"
                  >
                    
                    {/* Badge */}
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-stone-400">Pass Identification</span>
                        <h4 className="font-mono text-sm font-bold text-stone-900">{res.id}</h4>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[9px] uppercase font-bold text-emerald-800">
                        Cleared
                      </span>
                    </div>

                    {/* Passenger Specs */}
                    <div className="space-y-1.5 pt-2 border-t border-stone-100">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-stone-400">Visitor:</span>
                        <strong className="text-stone-700 font-medium">{res.name}</strong>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-stone-400">Assigned Lounge:</span>
                        <strong className="text-stone-700 font-medium text-right capitalize">
                          {associatedTable ? getTableTypeLabel(associatedTable.type) : 'Main Floor'} ({res.tableId.toUpperCase()})
                        </strong>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-stone-400">Schedule Parameter:</span>
                        <strong className="text-stone-700 font-medium font-mono">{res.date} @ {res.timeSlot}</strong>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-stone-400">Cargo Weight:</span>
                        <strong className="text-stone-700 font-medium font-mono">{res.guestsCount} Guests</strong>
                      </div>
                    </div>

                    {/* Action Cancel */}
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[9px] text-stone-400 font-mono">Simulated Gate Pass</span>
                      <button
                        id={`cancel-res-${res.id}`}
                        onClick={() => {
                          if (confirm(`Do you wish to request cancellation of Boarding Plan ${res.id}?`)) {
                            onCancelReservation(res.id);
                          }
                        }}
                        className="flex items-center space-x-1 rounded-lg px-2.5 py-1 text-[10px] font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors uppercase tracking-wider font-mono"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Cancel Flight</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
