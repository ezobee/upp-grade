/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, PlusCircle, Clock, Trash2, ArrowRight, BookOpen, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Deadline } from '../types';

interface CalendarViewProps {
  deadlines: Deadline[];
  onAddDeadline: (dl: Omit<Deadline, 'id'>) => void;
  onDeleteDeadline: (id: string) => void;
}

export default function CalendarView({ deadlines, onAddDeadline, onDeleteDeadline }: CalendarViewProps) {
  
  // Date states for the monthly calendar grid view - initialized to user's local date
  const [currentDate, setCurrentDate] = useState(() => new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthName = monthNames[month];

  // Dynamically calculate weeks for the calendar grid
  const getMonthWeeks = () => {
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay(); // 0 = Sunday, 6 = Saturday
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    const weeks: (number | null)[][] = [];
    let currentWeek: (number | null)[] = [];
    
    // Empty padding slots
    for (let i = 0; i < startDayOfWeek; i++) {
      currentWeek.push(null);
    }
    
    // Fill days
    for (let day = 1; day <= totalDays; day++) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }
    
    // Padding end
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      weeks.push(currentWeek);
    }
    
    return weeks;
  };

  const monthWeeks = getMonthWeeks();

  // States for scheduler
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [eventTitle, setEventTitle] = useState('');
  const [eventSubject, setEventSubject] = useState('Computer Architecture');
  const [eventTime, setEventTime] = useState('14:00');
  const [eventUrgency, setEventUrgency] = useState<'low' | 'medium' | 'high'>('medium');

  const handleCellClick = (day: number | null) => {
    if (!day) return;
    setSelectedDay(day);
    setShowEventModal(true);
  };

  const handleSchedulerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !selectedDay) return;

    const shortMonth = monthNames[month].substring(0, 3).toUpperCase();

    onAddDeadline({
      title: eventTitle,
      subject: eventSubject,
      date: `${shortMonth} ${selectedDay}`,
      time: eventTime,
      urgency: eventUrgency,
    });

    setEventTitle('');
    setSelectedDay(null);
    setShowEventModal(false);
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-on-surface">
      
      {/* View Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface tracking-tight font-sans">Academic Calendar</h2>
          <p className="text-xs font-semibold text-outline">Schedule project submissions, exam milestones, and collaborative study groups.</p>
        </div>

        <button 
          id="calendar-add-event-btn"
          onClick={() => {
            setSelectedDay(15); // Default day for rapid scheduler
            setShowEventModal(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover shadow-sm transition-all cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          <span>Quick Schedule Deadline</span>
        </button>
      </section>

      {/* Grid: 2-Column Calendar Month & Academic Deadlines checks list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Academic Month grid view */}
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-outline-variant/50 mb-4 gap-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <h3 className="text-sm font-extrabold text-on-surface min-w-[120px]">{monthName} {year}</h3>
                </div>
                
                {/* Month navigation buttons */}
                <div className="inline-flex rounded-lg border border-outline-variant overflow-hidden h-8 bg-surface-container-low shadow-xs">
                  <button
                    onClick={() => {
                      setCurrentDate(prev => {
                        const nextDate = new Date(prev);
                        nextDate.setMonth(nextDate.getMonth() - 1);
                        return nextDate;
                      });
                    }}
                    className="p-1 px-2.5 hover:bg-neutral-50 text-outline hover:text-on-surface transition-colors cursor-pointer border-r border-outline-variant flex items-center justify-center"
                    title="Previous Month"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setCurrentDate(prev => {
                        const nextDate = new Date(prev);
                        nextDate.setMonth(nextDate.getMonth() + 1);
                        return nextDate;
                      });
                    }}
                    className="p-1 px-2.5 hover:bg-neutral-50 text-outline hover:text-on-surface transition-colors cursor-pointer flex items-center justify-center"
                    title="Next Month"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <span className="text-[10px] font-extrabold text-outline uppercase tracking-widest bg-surface-container px-2.5 py-1 rounded border border-outline-variant self-start sm:self-auto">UTC TIME ZONE</span>
            </div>

            {/* Days of week header line */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-extrabold text-outline uppercase tracking-wider mb-2">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Dynamic Month Weeks Grid */}
            <div className="grid grid-cols-7 gap-1.5 flex-grow">
              {monthWeeks.flat().map((day, idx) => {
                const shortMonth = monthNames[month].substring(0, 3).toUpperCase();
                const hasDeadline = day !== null && deadlines.some(d => d.date.trim().toUpperCase() === `${shortMonth} ${day}`);
                
                const today = new Date();
                const isToday = day !== null && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

                return (
                  <div 
                    key={idx}
                    onClick={() => handleCellClick(day)}
                    className={`h-11 sm:h-14 md:h-16 rounded-xl border p-2 flex flex-col justify-between relative transition-all group select-none ${
                      day === null 
                        ? 'bg-surface-container-low/20 border-transparent pointer-events-none' 
                        : isToday
                          ? 'bg-primary-fixed border-primary-fixed-dim border-2 cursor-pointer'
                          : 'bg-surface border-outline-variant/65 hover:border-primary cursor-pointer'
                    }`}
                  >
                    <span className={`text-xs font-bold ${isToday ? 'text-primary' : 'text-on-surface-variant'}`}>
                      {day}
                    </span>

                    {/* Deadline dot indicators */}
                    {hasDeadline && (
                      <div className="flex justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-error-text animate-ping absolute top-2 right-2"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-error-text absolute top-2 right-2"></span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/60 mt-6 text-center">
            <p className="text-[10px] font-semibold text-outline">Click any available cell date above to log custom course events.</p>
          </div>
        </section>

        {/* Dynamic Deadline list side panel */}
        <section className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/65 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                <h3 className="text-sm font-extrabold text-on-surface">Scheduled Deadlines List</h3>
              </div>
            </div>

            <div className="space-y-3.5 max-h-[310px] overflow-y-auto pr-1">
              {deadlines.map((dl) => {
                const urgencyColors = {
                  high: 'bg-error-container text-on-error-container border-error-container',
                  medium: 'bg-tertiary-fixed text-on-tertiary-fixed border-tertiary-fixed-dim',
                  low: 'bg-secondary-container text-on-secondary-container border-secondary-container',
                };
                return (
                  <div key={dl.id} className="p-3 bg-surface border border-outline-variant/80 hover:border-primary rounded-xl flex items-center justify-between gap-4 transition-all relative group">
                    <div className="flex items-center gap-3 w-4/5">
                      <div className="w-11 h-11 bg-surface-container rounded-lg flex flex-col items-center justify-center font-sans tracking-tight shrink-0">
                        <span className="text-[8px] font-black text-outline uppercase">{dl.date.split(' ')[0]}</span>
                        <span className="text-base font-black leading-none mt-0.5">{dl.date.split(' ')[1]}</span>
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-on-surface truncate pr-2">{dl.title}</h4>
                        <p className="text-[10px] text-outline font-semibold mt-1">{dl.subject} • {dl.time}</p>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[8.5px] font-extrabold uppercase border mt-1 ${urgencyColors[dl.urgency]}`}>
                          {dl.urgency}
                        </span>
                      </div>
                    </div>

                    <button 
                      onClick={() => onDeleteDeadline(dl.id)}
                      className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/20 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
              {deadlines.length === 0 && (
                <div className="py-12 text-center text-outline text-xs">No upcoming events found.</div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-outline-variant/60 mt-3 text-center">
            <p className="text-[10px] font-semibold text-outline">Synchronized under Academic Calendar standards.</p>
          </div>
        </section>

      </div>

      {/* INTERACTIVE EVENT SCHEDULER OVERLAY MODAL */}
      {showEventModal && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 sm:p-6 overflow-y-auto">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in text-on-surface font-sans my-auto max-h-[90vh] flex flex-col">
            
            {/* Modal Heading Header */}
            <div className="p-5 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <h3 className="text-base font-bold text-on-surface">Schedule {monthName} Event (Day {selectedDay || 15})</h3>
              </div>
              <button 
                onClick={() => {
                  setSelectedDay(null);
                  setShowEventModal(false);
                }}
                className="text-outline hover:text-on-surface cursor-pointer text-base p-1.5"
              >
                ✕
              </button>
            </div>

            {/* Modal Input Form */}
            <form onSubmit={handleSchedulerSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[60vh] flex-grow">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Event / Submission Title</label>
                <input 
                  type="text" 
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="e.g. Midterm Exams, Lab experiment..."
                  required
                  className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-outline uppercase tracking-wider">Associated Subject</label>
                <input 
                  type="text" 
                  value={eventSubject}
                  onChange={(e) => setEventSubject(e.target.value)}
                  placeholder="Computer Architecture MAT405..."
                  required
                  className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Start Time</label>
                  <input 
                    type="time" 
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    required
                    className="w-full h-11 px-4 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-outline uppercase tracking-wider">Urgency Level</label>
                  <select 
                    value={eventUrgency}
                    onChange={(e) => setEventUrgency(e.target.value as any)}
                    className="w-full h-11 px-3 bg-surface border border-outline-variant rounded-xl text-xs font-bold outline-none text-on-surface"
                  >
                    <option value="low">Low urgency</option>
                    <option value="medium">Medium urgency</option>
                    <option value="high">High priority</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => {
                    setSelectedDay(null);
                    setShowEventModal(false);
                  }}
                  className="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold hover:bg-surface-container text-on-surface-variant transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-primary-hover active:scale-95 transition-all shadow-sm cursor-pointer"
                >
                  Save Academic Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
