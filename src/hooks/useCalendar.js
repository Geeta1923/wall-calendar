import { useState, useCallback, useMemo } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, addMonths, subMonths, isSameDay,
  isWithinInterval, isAfter, isBefore, format, getDay,
} from 'date-fns';

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentDate]);

  const navigateMonth = useCallback((dir) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentDate(prev => dir === 1 ? addMonths(prev, 1) : subMonths(prev, 1));
      setIsAnimating(false);
    }, 200);
  }, []);

  const handleDayClick = useCallback((day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  }, [startDate, endDate]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  const getDayState = useCallback((day) => {
    const isStart = startDate && isSameDay(day, startDate);
    const isEnd = endDate && isSameDay(day, endDate);
    const effectiveEnd = endDate || hoverDate;
    const inRange = startDate && effectiveEnd && !isEnd &&
      isWithinInterval(day, {
        start: isAfter(effectiveEnd, startDate) ? startDate : effectiveEnd,
        end: isAfter(effectiveEnd, startDate) ? effectiveEnd : startDate,
      }) && !isStart;
    const isToday = isSameDay(day, new Date());
    const isCurrentMonth = day.getMonth() === currentDate.getMonth();

    return { isStart, isEnd, inRange, isToday, isCurrentMonth };
  }, [startDate, endDate, hoverDate, currentDate]);

  const goToToday = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentDate(new Date());
      setIsAnimating(false);
    }, 200);
  }, []);

  return {
    currentDate, calendarDays,
    startDate, endDate, hoverDate, setHoverDate,
    navigateMonth, goToToday, handleDayClick, clearSelection, getDayState,
    isAnimating,
  };
}
