import { describe, it, expect } from 'vitest';
import {
  isSameDay,
  getFirstDayOfMonth,
  getLastDayOfMonth,
  getFirstDayOfWeek,
  getDaysInMonth,
  getCalendarDays,
  formatMonthYear,
} from './dateUtils';

describe('dateUtils', () => {
  describe('isSameDay', () => {
    it('returns true for the same day', () => {
      const date1 = new Date(2022, 9, 3, 10, 30);
      const date2 = new Date(2022, 9, 3, 15, 45);
      expect(isSameDay(date1, date2)).toBe(true);
    });

    it('returns false for different days', () => {
      const date1 = new Date(2022, 9, 3);
      const date2 = new Date(2022, 9, 4);
      expect(isSameDay(date1, date2)).toBe(false);
    });

    it('returns false for different months', () => {
      const date1 = new Date(2022, 9, 3);
      const date2 = new Date(2022, 10, 3);
      expect(isSameDay(date1, date2)).toBe(false);
    });

    it('returns false for different years', () => {
      const date1 = new Date(2022, 9, 3);
      const date2 = new Date(2023, 9, 3);
      expect(isSameDay(date1, date2)).toBe(false);
    });
  });

  describe('getFirstDayOfMonth', () => {
    it('returns the first day of the month', () => {
      const date = new Date(2022, 9, 15);
      const firstDay = getFirstDayOfMonth(date);
      expect(firstDay.getDate()).toBe(1);
      expect(firstDay.getMonth()).toBe(9);
      expect(firstDay.getFullYear()).toBe(2022);
    });
  });

  describe('getLastDayOfMonth', () => {
    it('returns the last day of a 31-day month', () => {
      const date = new Date(2022, 9, 15);
      const lastDay = getLastDayOfMonth(date);
      expect(lastDay.getDate()).toBe(31);
    });

    it('returns the last day of a 30-day month', () => {
      const date = new Date(2022, 8, 15);
      const lastDay = getLastDayOfMonth(date);
      expect(lastDay.getDate()).toBe(30);
    });

    it('handles February correctly in non-leap year', () => {
      const date = new Date(2022, 1, 15);
      const lastDay = getLastDayOfMonth(date);
      expect(lastDay.getDate()).toBe(28);
    });

    it('handles February correctly in leap year', () => {
      const date = new Date(2020, 1, 15);
      const lastDay = getLastDayOfMonth(date);
      expect(lastDay.getDate()).toBe(29);
    });
  });

  describe('getFirstDayOfWeek', () => {
    it('returns correct day of week for October 2022 (Saturday)', () => {
      const date = new Date(2022, 9, 3);
      expect(getFirstDayOfWeek(date)).toBe(6);
    });

    it('returns correct day of week for March 2020 (Sunday)', () => {
      const date = new Date(2020, 2, 23);
      expect(getFirstDayOfWeek(date)).toBe(0);
    });
  });

  describe('getDaysInMonth', () => {
    it('returns correct number of days for various months', () => {
      expect(getDaysInMonth(new Date(2022, 0, 1))).toBe(31);
      expect(getDaysInMonth(new Date(2022, 1, 1))).toBe(28);
      expect(getDaysInMonth(new Date(2020, 1, 1))).toBe(29);
      expect(getDaysInMonth(new Date(2022, 3, 1))).toBe(30);
      expect(getDaysInMonth(new Date(2022, 9, 1))).toBe(31);
    });
  });

  describe('getCalendarDays', () => {
    it('returns 42 days (6 weeks)', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      expect(days).toHaveLength(42);
    });

    it('includes days from previous month to fill first week', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      
      expect(days[0].isCurrentMonth).toBe(false);
      expect(days[1].isCurrentMonth).toBe(false);
      expect(days[2].isCurrentMonth).toBe(false);
      expect(days[3].isCurrentMonth).toBe(false);
      expect(days[4].isCurrentMonth).toBe(false);
    });

    it('includes all days from current month', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      
      const currentMonthDays = days.filter((day) => day.isCurrentMonth);
      expect(currentMonthDays).toHaveLength(31);
    });

    it('includes days from next month to fill last week', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      
      const lastFewDays = days.slice(-10);
      const nextMonthDays = lastFewDays.filter((day) => !day.isCurrentMonth);
      expect(nextMonthDays.length).toBeGreaterThan(0);
    });

    it('highlights the correct date', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      
      const highlightedDay = days.find((day) => day.isHighlighted);
      expect(highlightedDay).toBeDefined();
      expect(highlightedDay?.day).toBe(3);
      expect(highlightedDay?.isCurrentMonth).toBe(true);
    });

    it('does not highlight other dates', () => {
      const date = new Date(2022, 9, 3);
      const days = getCalendarDays(date, date);
      
      const highlightedDays = days.filter((day) => day.isHighlighted);
      expect(highlightedDays).toHaveLength(1);
    });
  });

  describe('formatMonthYear', () => {
    it('formats month and year correctly', () => {
      expect(formatMonthYear(new Date(2022, 9, 3))).toBe('October 2022');
      expect(formatMonthYear(new Date(2020, 2, 23))).toBe('March 2020');
      expect(formatMonthYear(new Date(2023, 0, 1))).toBe('January 2023');
    });
  });
});
