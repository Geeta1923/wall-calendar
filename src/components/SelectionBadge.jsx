'use client';

import { format, differenceInDays } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function SelectionBadge({ startDate, endDate, onClear, darkMode }) {
  const hasSelection = startDate || endDate;
  const days = startDate && endDate ? differenceInDays(endDate, startDate) + 1 : null;

  return (
    <AnimatePresence>
      {hasSelection && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            borderBottom: darkMode ? '1px solid #3a2e22' : '1px solid #e0d0b0',
            overflow: 'hidden',
          }}
        >
          <div className="px-4 py-2.5 flex items-center justify-between">
            <div style={{ fontSize: '12px', fontFamily: 'DM Sans' }}>
              <div style={{ color: darkMode ? '#c0a880' : '#6b5040', fontWeight: 500, marginBottom: '2px' }}>
                {startDate && !endDate ? (
                  <span>📅 {format(startDate, 'MMM d, yyyy')}</span>
                ) : startDate && endDate ? (
                  <span>
                    {format(startDate, 'MMM d')} → {format(endDate, 'MMM d, yyyy')}
                  </span>
                ) : null}
              </div>
              {days && (
                <div style={{ color: darkMode ? '#8a7060' : '#a09070', fontSize: '11px' }}>
                  {days} {days === 1 ? 'day' : 'days'} selected
                </div>
              )}
              {startDate && !endDate && (
                <div style={{ color: darkMode ? '#8a7060' : '#a09070', fontSize: '11px' }}>
                  Click another date to set range
                </div>
              )}
            </div>
            <button
              onClick={onClear}
              style={{
                width: '22px', height: '22px',
                borderRadius: '50%',
                border: darkMode ? '1px solid #5a4030' : '1px solid #d0b890',
                background: 'transparent',
                cursor: 'pointer',
                color: darkMode ? '#8a7060' : '#a08060',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                outline: 'none',
              }}
              title="Clear selection"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
