'use client';

import { isSameMonth, format } from 'date-fns';
import { getHoliday } from '@/data/calendarData';

export default function CalendarGrid({
  days, currentDate, getDayState, onDayClick, onDayHover,
  startDate, endDate, darkMode,
}) {
  return (
    <div className="grid grid-cols-7 gap-y-1" style={{ flex: 1 }}>
      {days.map((day, i) => {
        const { isStart, isEnd, inRange, isToday, isCurrentMonth } = getDayState(day);
        const holiday = getHoliday(day);
        const isWeekend = day.getDay() === 0 || day.getDay() === 6;

        // Determine range strip classes
        const isFirstInRow = i % 7 === 0;
        const isLastInRow = i % 7 === 6;
        const showRangeLeft = inRange && !isFirstInRow && !isStart;
        const showRangeRight = inRange && !isLastInRow && !isEnd;
        const isRangeStart = isStart && endDate;
        const isRangeEnd = isEnd && startDate;

        let cellBg = 'transparent';
        let cellColor = darkMode ? '#e0d0b8' : '#2c2010';
        let cellBorder = 'none';
        let cellRadius = '50%';
        let cellFontWeight = isToday ? 600 : 400;
        let stripBg = 'transparent';

        if (!isCurrentMonth) {
          cellColor = darkMode ? '#4a3a28' : '#c8b898';
        } else if (isWeekend && !isStart && !isEnd) {
          cellColor = darkMode ? '#c09070' : '#8a5a3a';
        }

        if (isStart || isEnd) {
          cellBg = '#c0392b';
          cellColor = 'white';
          cellFontWeight = 600;
        } else if (isToday && !inRange) {
          cellColor = '#c0392b';
        }

        if (inRange) {
          stripBg = darkMode ? 'rgba(192,57,43,0.15)' : 'rgba(192,57,43,0.1)';
        }

        // Range strip extends left/right of the circle
        const stripStyle = {
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          height: '32px',
          background: stripBg,
          zIndex: 0,
          left: inRange && isFirstInRow ? 0 : (isRangeStart ? '50%' : 0),
          right: inRange && isLastInRow ? 0 : (isRangeEnd ? '50%' : 0),
        };

        return (
          <div
            key={day.toISOString()}
            className="relative flex items-center justify-center"
            style={{ height: '40px' }}
            onMouseLeave={() => onDayHover(null)}
          >
            {/* Range strip background */}
            {(inRange || isRangeStart || isRangeEnd) && (
              <div style={{
                ...stripStyle,
                left: isRangeStart ? '50%' : (isFirstInRow ? 0 : (inRange ? 0 : 'auto')),
                right: isRangeEnd ? '50%' : (isLastInRow ? 0 : (inRange ? 0 : 'auto')),
                background: darkMode ? 'rgba(192,57,43,0.15)' : 'rgba(192,57,43,0.09)',
              }} />
            )}

            {/* Day number button */}
            <button
              onClick={() => isCurrentMonth && onDayClick(day)}
              onMouseEnter={() => isCurrentMonth && onDayHover(day)}
              title={holiday || undefined}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: cellBg,
                color: cellColor,
                fontWeight: cellFontWeight,
                fontSize: '13px',
                border: isToday && !isStart && !isEnd
                  ? `1.5px solid ${darkMode ? 'rgba(192,57,43,0.5)' : 'rgba(192,57,43,0.4)'}`
                  : 'none',
                cursor: isCurrentMonth ? 'pointer' : 'default',
                position: 'relative',
                zIndex: 1,
                transition: 'all 0.12s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                fontFamily: 'DM Sans',
                outline: 'none',
                boxShadow: (isStart || isEnd) ? '0 2px 8px rgba(192,57,43,0.35)' : 'none',
              }}
              onMouseEnter={e => {
                if (isCurrentMonth && !isStart && !isEnd) {
                  e.currentTarget.style.background = darkMode
                    ? 'rgba(192,57,43,0.2)'
                    : 'rgba(192,57,43,0.1)';
                  e.currentTarget.style.color = '#c0392b';
                }
                onDayHover(day);
              }}
              onMouseLeave={e => {
                if (!isStart && !isEnd) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = cellColor;
                }
                onDayHover(null);
              }}
            >
              <span style={{ lineHeight: 1 }}>{format(day, 'd')}</span>
              {holiday && isCurrentMonth && (
                <span style={{
                  width: '3px', height: '3px',
                  borderRadius: '50%',
                  background: isStart || isEnd ? 'rgba(255,255,255,0.7)' : '#c0392b',
                  display: 'block',
                  marginTop: '1px',
                  flexShrink: 0,
                }} />
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
