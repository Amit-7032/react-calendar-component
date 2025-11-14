import { memo } from 'react';
import { cn } from '../../utils/cn';

interface CalendarDayCellProps {
  day: number;
  isCurrentMonth: boolean;
  isHighlighted: boolean;
  date: Date;
}

const CalendarDayCell = ({
  day,
  isCurrentMonth,
  isHighlighted,
  date: _date,
}: CalendarDayCellProps) => {
  const ariaLabel = isHighlighted
    ? `${day}, highlighted date`
    : `${day}${!isCurrentMonth ? ', other month' : ''}`;

  return (
    <div
      className={cn(
        'aspect-square flex items-center justify-center text-sm text-[#d4d4d4] cursor-default select-none transition-colors',
        !isCurrentMonth && 'text-[#6a6a6a] opacity-60',
        isHighlighted && 'bg-[#3e3e3e] text-white font-semibold rounded-sm'
      )}
      role="gridcell"
      aria-label={ariaLabel}
      aria-selected={isHighlighted}
    >
      {day}
    </div>
  );
};

CalendarDayCell.displayName = 'CalendarDayCell';

export default memo(CalendarDayCell);
