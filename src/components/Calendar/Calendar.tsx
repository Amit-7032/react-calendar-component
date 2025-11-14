import { useMemo } from 'react';
import { CalendarProps } from '../../types/calendar.types';
import { getCalendarDays, formatMonthYear } from '../../utils/dateUtils';
import { DAYS_OF_WEEK } from '../../types/calendar.types';
import CalendarDayCell from '../CalendarDayCell/CalendarDayCell';

const Calendar = ({ date }: CalendarProps) => {
  // Memoize calendar days calculation to avoid recalculating on every render
  const calendarDays = useMemo(() => getCalendarDays(date, date), [date]);
  
  // Memoize month/year formatting
  const monthYear = useMemo(() => formatMonthYear(date), [date]);

  return (
    <div
      className="flex flex-col w-full max-w-[400px] bg-[#1e1e1e] text-[#d4d4d4] font-mono p-4 rounded"
      role="grid"
      aria-label={`Calendar for ${monthYear}`}
    >
      <div className="mb-3 text-center" role="banner">
        <h2 className="text-xl font-semibold text-[#d4d4d4] m-0 p-0">{monthYear}</h2>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2" role="row">
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className="text-center font-medium text-sm text-[#d4d4d4] py-2"
            role="columnheader"
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1" role="rowgroup">
        {calendarDays.map((calendarDay, index) => (
          <CalendarDayCell
            key={`${calendarDay.date.getTime()}-${index}`}
            day={calendarDay.day}
            isCurrentMonth={calendarDay.isCurrentMonth}
            isHighlighted={calendarDay.isHighlighted}
            date={calendarDay.date}
          />
        ))}
      </div>
    </div>
  );
};

export default Calendar;
