'use client';

import { format } from 'date-fns';

export default function MonthHeader({ currentDate, onPrev, onNext, darkMode }) {
  const btnStyle = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: darkMode ? '1px solid #4a3a28' : '1px solid #d4c4a0',
    background: 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: darkMode ? '#c0a880' : '#6b5040',
    fontSize: '14px',
    transition: 'all 0.15s',
    outline: 'none',
  };

  return (
    <div className="flex items-center justify-between">
      <div>
        <p style={{
          fontSize: '11px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: darkMode ? '#7a6a50' : '#a08060',
          fontFamily: 'DM Sans',
          marginBottom: '2px',
        }}>
          {format(currentDate, 'yyyy')}
        </p>
        <h3 style={{
          fontFamily: 'Playfair Display',
          fontSize: '26px',
          fontWeight: 600,
          color: darkMode ? '#e0d0b0' : '#2c2010',
          lineHeight: 1,
          fontStyle: 'italic',
        }}>
          {format(currentDate, 'MMMM')}
        </h3>
      </div>
      <div className="flex items-center gap-2">
        <button style={btnStyle} onClick={onPrev}
          onMouseEnter={e => e.currentTarget.style.background = darkMode ? 'rgba(200,160,100,0.12)' : 'rgba(160,110,60,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          aria-label="Previous month">
          ←
        </button>
        <button style={btnStyle} onClick={onNext}
          onMouseEnter={e => e.currentTarget.style.background = darkMode ? 'rgba(200,160,100,0.12)' : 'rgba(160,110,60,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          aria-label="Next month">
          →
        </button>
      </div>
    </div>
  );
}
