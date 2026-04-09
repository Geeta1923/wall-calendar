'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, isSameMonth } from 'date-fns';
import { useCalendar } from '@/hooks/useCalendar';
import { useNotes } from '@/hooks/useNotes';
import { MONTH_IMAGES, getHoliday } from '@/data/calendarData';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import MonthHeader from './MonthHeader';
import SelectionBadge from './SelectionBadge';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function WallCalendar() {
  const [darkMode, setDarkMode] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [prevMonth, setPrevMonth] = useState(null);
  const calRef = useRef(null);

  const cal = useCalendar();
  const notes = useNotes();

  const monthIndex = cal.currentDate.getMonth();
  const monthImage = MONTH_IMAGES[monthIndex];

  // Track dark mode in localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('calendar-theme');
      if (stored === 'dark') setDarkMode(true);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem('calendar-theme', darkMode ? 'dark' : 'light'); } catch {}
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // When month changes, reset image loaded state
  useEffect(() => {
    setImageLoaded(false);
  }, [monthIndex]);

  const monthNote = notes.getMonthNote(cal.currentDate);

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 py-10 ${darkMode ? 'dark' : ''}`}
      style={{ background: darkMode ? '#0d0a07' : '#2c2416' }}>

      {/* Wall texture background pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 3px)`,
        }} />

      {/* Calendar container */}
      <div ref={calRef} className="w-full max-w-5xl relative"
        style={{ filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.5))' }}>

        {/* Ring binding bar */}
        <div className="ring-binding relative z-20" style={{
          background: 'linear-gradient(180deg, #9a8068 0%, #6b5040 30%, #7a6050 60%, #5a4030 100%)',
          borderRadius: '8px 8px 0 0',
          height: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          padding: '0 32px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}>
          {/* Ring holes */}
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="ring-hole" />
          ))}
        </div>

        {/* Main calendar body */}
        <div className="calendar-surface relative overflow-hidden"
          style={{
            borderRadius: '0 0 8px 8px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
            border: darkMode ? '1px solid #3a2e22' : '1px solid #d4c4a8',
            borderTop: 'none',
          }}>

          {/* Theme & Controls bar */}
          <div className="flex items-center justify-between px-4 py-2"
            style={{
              borderBottom: darkMode ? '1px solid #3a2e22' : '1px solid #e8d8b8',
              background: darkMode ? 'rgba(30,20,10,0.5)' : 'rgba(240,228,195,0.6)',
            }}>
            <span className="text-xs font-mono tracking-widest uppercase"
              style={{ color: darkMode ? '#8a7a60' : '#8a7060', fontSize: '10px' }}>
              WALL CALENDAR
            </span>
            <div className="flex items-center gap-3">
              {/* Today button */}
              <button
                className="text-xs px-3 py-1 rounded-full border transition-all"
                style={{
                  fontSize: '11px',
                  borderColor: darkMode ? '#5a4030' : '#c4a880',
                  color: darkMode ? '#c4a880' : '#6b5040',
                  background: 'transparent',
                  cursor: 'pointer',
                  outline: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.background = darkMode ? 'rgba(200,160,100,0.1)' : 'rgba(160,110,60,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                onClick={cal.goToToday}
              >
                Today
              </button>
              {/* Dark mode toggle */}
              <button
                onClick={() => setDarkMode(d => !d)}
                className="w-8 h-8 rounded-full flex items-center justify-center border transition-all"
                style={{
                  borderColor: darkMode ? '#5a4030' : '#c4a880',
                  background: 'transparent',
                }}
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                <span style={{ fontSize: '14px' }}>{darkMode ? '☀️' : '🌙'}</span>
              </button>
            </div>
          </div>

          {/* Desktop: side-by-side | Mobile: stacked */}
          <div className="flex flex-col lg:flex-row">

            {/* LEFT: Hero image + month header */}
            <div className="lg:w-72 xl:w-80 flex-shrink-0 relative flex flex-col"
              style={{
                borderRight: darkMode ? '1px solid #3a2e22' : '1px solid #e0d0b0',
              }}>

              {/* Hero Image */}
              <div className="hero-section relative" style={{ height: '220px', flexShrink: 0 }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={monthIndex}
                    src={monthImage.url}
                    alt={monthImage.alt}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    onLoad={() => setImageLoaded(true)}
                  />
                </AnimatePresence>

                {/* Month overlay on image */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-4"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                  }}>
                  <motion.div
                    key={`month-${monthIndex}`}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="text-white/70 text-xs tracking-widest uppercase mb-0.5"
                      style={{ fontFamily: 'DM Sans', fontSize: '10px', letterSpacing: '0.15em' }}>
                      {format(cal.currentDate, 'yyyy')}
                    </p>
                    <h2 className="text-white font-display text-3xl leading-none"
                      style={{ fontFamily: 'Playfair Display', fontWeight: 600, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                      {format(cal.currentDate, 'MMMM')}
                    </h2>
                  </motion.div>
                </div>
              </div>

              {/* Selection info */}
              <SelectionBadge
                startDate={cal.startDate}
                endDate={cal.endDate}
                onClear={cal.clearSelection}
                darkMode={darkMode}
              />

              {/* Notes panel */}
              <NotesPanel
                currentDate={cal.currentDate}
                startDate={cal.startDate}
                endDate={cal.endDate}
                monthNote={monthNote}
                onSaveMonthNote={(text) => notes.saveMonthNote(cal.currentDate, text)}
                rangeNote={notes.rangeNote}
                onSetRangeNote={notes.setRangeNote}
                activeTab={notes.activeTab}
                onSetActiveTab={notes.setActiveTab}
                darkMode={darkMode}
              />
            </div>

            {/* RIGHT: Calendar grid */}
            <div className="flex-1 p-4 md:p-6 flex flex-col"
              style={{ minHeight: '420px' }}>

              {/* Month navigation */}
              <MonthHeader
                currentDate={cal.currentDate}
                onPrev={() => cal.navigateMonth(-1)}
                onNext={() => cal.navigateMonth(1)}
                darkMode={darkMode}
              />

              {/* Day labels */}
              <div className="grid grid-cols-7 mt-3 mb-1">
                {DAY_LABELS.map(d => (
                  <div key={d} className="text-center py-1"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      color: d === 'Sun' || d === 'Sat'
                        ? (darkMode ? '#8a6050' : '#b08060')
                        : (darkMode ? '#8a7a60' : '#8a7060'),
                      fontFamily: 'DM Sans',
                    }}>
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={format(cal.currentDate, 'yyyy-MM')}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1"
                >
                  <CalendarGrid
                    days={cal.calendarDays}
                    currentDate={cal.currentDate}
                    getDayState={cal.getDayState}
                    onDayClick={cal.handleDayClick}
                    onDayHover={cal.setHoverDate}
                    startDate={cal.startDate}
                    endDate={cal.endDate}
                    darkMode={darkMode}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image credit */}
              <div className="mt-3 text-right">
                <span style={{
                  fontSize: '10px',
                  color: darkMode ? '#5a4a38' : '#b8a890',
                  fontStyle: 'italic',
                }}>
                  {monthImage.alt}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Shadow strip below calendar */}
        <div style={{
          height: '12px',
          background: 'rgba(0,0,0,0.25)',
          borderRadius: '0 0 12px 12px',
          marginTop: '-4px',
          filter: 'blur(4px)',
        }} />
      </div>
    </div>
  );
}
