import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';

export function useNotes() {
  const [monthNotes, setMonthNotes] = useState({});
  const [rangeNote, setRangeNote] = useState('');
  const [activeTab, setActiveTab] = useState('month'); // 'month' | 'range'

  useEffect(() => {
    try {
      const stored = localStorage.getItem('calendar-notes');
      if (stored) setMonthNotes(JSON.parse(stored));
    } catch {}
  }, []);

  const saveMonthNote = useCallback((date, text) => {
    const key = format(date, 'yyyy-MM');
    setMonthNotes(prev => {
      const updated = { ...prev, [key]: text };
      try { localStorage.setItem('calendar-notes', JSON.stringify(updated)); } catch {}
      return updated;
    });
  }, []);

  const getMonthNote = useCallback((date) => {
    const key = format(date, 'yyyy-MM');
    return monthNotes[key] || '';
  }, [monthNotes]);

  return {
    monthNotes, rangeNote, setRangeNote,
    activeTab, setActiveTab,
    saveMonthNote, getMonthNote,
  };
}
