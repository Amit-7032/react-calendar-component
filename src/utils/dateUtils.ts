import { CalendarDay, DayOfWeek } from '../types/calendar.types';

// Checks if two dates represent the same day (ignoring time)
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

// Gets the first day of the month
export const getFirstDayOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

// Gets the last day of the month
export const getLastDayOfMonth = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

// Gets the day of the week for the first day of the month (0 = Sunday, 6 = Saturday)
export const getFirstDayOfWeek = (date: Date): DayOfWeek => {
  const firstDay = getFirstDayOfMonth(date);
  return firstDay.getDay() as DayOfWeek;
};

// Gets the number of days in a month
export const getDaysInMonth = (date: Date): number => {
  return getLastDayOfMonth(date).getDate();
};

// Creates a date object for a specific day
export const createDate = (year: number, month: number, day: number): Date => {
  return new Date(year, month, day);
};

// Gets all days to display in the calendar grid
// Includes days from previous/next month to fill the grid
export const getCalendarDays = (
  monthDate: Date,
  highlightedDate: Date
): CalendarDay[] => {
  const firstDayOfWeek = getFirstDayOfWeek(monthDate);
  const daysInMonth = getDaysInMonth(monthDate);

  const calendarDays: CalendarDay[] = [];

  // Add days from previous month to fill the first week
  const previousMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() - 1);
  const daysInPreviousMonth = getDaysInMonth(previousMonth);
  
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = daysInPreviousMonth - i;
    const date = createDate(
      previousMonth.getFullYear(),
      previousMonth.getMonth(),
      day
    );
    calendarDays.push({
      day,
      isCurrentMonth: false,
      date,
      isHighlighted: isSameDay(date, highlightedDate),
    });
  }

  // Add days from current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = createDate(
      monthDate.getFullYear(),
      monthDate.getMonth(),
      day
    );
    calendarDays.push({
      day,
      isCurrentMonth: true,
      date,
      isHighlighted: isSameDay(date, highlightedDate),
    });
  }

  // Add days from next month to fill the last week
  const totalCells = calendarDays.length;
  const remainingCells = 42 - totalCells; // 6 weeks * 7 days = 42 cells

  for (let day = 1; day <= remainingCells; day++) {
    const nextMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1);
    const date = createDate(
      nextMonth.getFullYear(),
      nextMonth.getMonth(),
      day
    );
    calendarDays.push({
      day,
      isCurrentMonth: false,
      date,
      isHighlighted: isSameDay(date, highlightedDate),
    });
  }

  return calendarDays;
};

// Formats month and year for display
export const formatMonthYear = (date: Date): string => {
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  return `${month} ${year}`;
};

