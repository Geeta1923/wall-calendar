'use client';

import { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

export default function NotesPanel({
  currentDate, startDate, endDate,
  monthNote, onSaveMonthNote,
  rangeNote, onSetRangeNote,
  activeTab, onSetActiveTab,
  darkMode,
}) {
  const [localMonthNote, setLocalMonthNote] = useState(monthNote);
  const textRef = useRef(null);
  const saveTimer = useRef(null);

  useEffect(() => {
    setLocalMonthNote(monthNote);
  }, [monthNote, currentDate]);

  const handleMonthNoteChange = (e) => {
    const val = e.target.value;
    setLocalMonthNote(val);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => onSaveMonthNote(val), 600);
  };

  const panelBg = darkMode ? 'rgba(20,14,8,0.4)' : 'rgba(248,240,220,0.5)';
  const borderColor = darkMode ? '#3a2e22' : '#e0d0b0';
  const tabActive = {
    borderBottom: `2px solid #c0392b`,
    color: darkMode ? '#e0c0a0' : '#4a2810',
    fontWeight: 600,
  };
  const tabInactive = {
    borderBottom: '2px solid transparent',
    color: darkMode ? '#6a5a48' : '#a08060',
    fontWeight: 400,
  };

  return (
    <div className="flex-1 flex flex-col" style={{
      borderTop: `1px solid ${borderColor}`,
      background: panelBg,
    }}>
      {/* Tabs */}
      <div className="flex" style={{ borderBottom: `1px solid ${borderColor}` }}>
        {[
          { key: 'month', label: `${format(currentDate, 'MMM')} Notes` },
          { key: 'range', label: 'Range Note' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => onSetActiveTab(tab.key)}
            style={{
              flex: 1,
              padding: '8px 12px',
              fontSize: '11px',
              fontFamily: 'DM Sans',
              letterSpacing: '0.04em',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              ...(activeTab === tab.key ? tabActive : tabInactive),
              transition: 'all 0.15s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Note content */}
      <div className="flex-1 p-3 relative" style={{ minHeight: '140px', maxHeight: '220px' }}>
        {activeTab === 'month' ? (
          <>
            <textarea
              ref={textRef}
              value={localMonthNote}
              onChange={handleMonthNoteChange}
              placeholder={`Notes for ${format(currentDate, 'MMMM yyyy')}…`}
              className="notes-area w-full h-full"
              style={{
                minHeight: '120px',
                resize: 'none',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontFamily: 'DM Sans',
                fontSize: '12.5px',
                color: darkMode ? '#c8b898' : '#3a2c1c',
                lineHeight: '1.9',
                backgroundImage: `repeating-linear-gradient(
                  transparent,
                  transparent calc(1.9em - 1px),
                  ${darkMode ? 'rgba(139,109,80,0.18)' : 'rgba(139,109,80,0.22)'} calc(1.9em - 1px),
                  ${darkMode ? 'rgba(139,109,80,0.18)' : 'rgba(139,109,80,0.22)'} 1.9em
                )`,
                paddingTop: '0.1em',
              }}
            />
            {/* Auto-save indicator */}
            <div style={{
              position: 'absolute',
              bottom: '8px',
              right: '12px',
              fontSize: '10px',
              color: darkMode ? '#4a3a28' : '#c0a880',
              fontStyle: 'italic',
            }}>
              auto-saved
            </div>
          </>
        ) : (
          <div>
            {startDate && endDate ? (
              <>
                <div style={{
                  fontSize: '10px',
                  color: darkMode ? '#6a5a48' : '#a08060',
                  marginBottom: '6px',
                  fontStyle: 'italic',
                }}>
                  {format(startDate, 'MMM d')} – {format(endDate, 'MMM d, yyyy')}
                </div>
                <textarea
                  value={rangeNote}
                  onChange={e => onSetRangeNote(e.target.value)}
                  placeholder="Add a note for this date range…"
                  style={{
                    width: '100%',
                    minHeight: '90px',
                    resize: 'none',
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontFamily: 'DM Sans',
                    fontSize: '12.5px',
                    color: darkMode ? '#c8b898' : '#3a2c1c',
                    lineHeight: '1.9',
                    backgroundImage: `repeating-linear-gradient(
                      transparent,
                      transparent calc(1.9em - 1px),
                      ${darkMode ? 'rgba(139,109,80,0.18)' : 'rgba(139,109,80,0.22)'} calc(1.9em - 1px),
                      ${darkMode ? 'rgba(139,109,80,0.18)' : 'rgba(139,109,80,0.22)'} 1.9em
                    )`,
                    paddingTop: '0.1em',
                  }}
                />
              </>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100px',
                color: darkMode ? '#5a4a38' : '#c0a880',
                fontSize: '12px',
                fontStyle: 'italic',
                textAlign: 'center',
                gap: '6px',
              }}>
                <span style={{ fontSize: '24px', opacity: 0.4 }}>📅</span>
                <span>Select a date range on the<br />calendar to add a note</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Holiday legend */}
      <div style={{
        padding: '6px 12px',
        borderTop: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '10px',
        color: darkMode ? '#5a4a38' : '#b0a080',
        fontStyle: 'italic',
      }}>
        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#c0392b', display: 'inline-block', flexShrink: 0 }} />
        Holiday marker
      </div>
    </div>
  );
}
