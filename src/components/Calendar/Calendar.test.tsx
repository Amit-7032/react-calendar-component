import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Calendar from './Calendar';
import { DAYS_OF_WEEK } from '../../types/calendar.types';

describe('Calendar Component', () => {
  describe('Rendering', () => {
    it('renders the calendar with correct month and year', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      expect(screen.getByText('October 2022')).toBeInTheDocument();
    });

    it('renders all days of the week', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      DAYS_OF_WEEK.forEach((day) => {
        expect(screen.getByText(day)).toBeInTheDocument();
      });
    });

    it('renders the correct number of calendar cells (42 cells for 6 weeks)', () => {
      const testDate = new Date(2022, 9, 3);
      const { container } = render(<Calendar date={testDate} />);

      const cells = container.querySelectorAll('[role="gridcell"]');
      expect(cells).toHaveLength(42);
    });

    it('highlights the correct date', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      const highlightedCell = screen.getByRole('gridcell', { selected: true });
      expect(highlightedCell).toHaveTextContent('3');
      expect(highlightedCell).toHaveAttribute('aria-selected', 'true');
      // Check for Tailwind highlight classes
      const classNames = highlightedCell.className;
      expect(classNames).toContain('bg-[#3e3e3e]');
      expect(classNames).toContain('font-semibold');
    });

    it('does not highlight other dates', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      // Get all cells with text '4' and find the one from current month
      const cellsWith4 = screen.getAllByText('4');
      const currentMonthCell = cellsWith4.find(cell => 
        !cell.className.includes('opacity-60')
      );
      
      expect(currentMonthCell).toBeDefined();
      expect(currentMonthCell).toHaveAttribute('aria-selected', 'false');
      expect(currentMonthCell?.className).not.toContain('bg-[#3e3e3e]');
    });
  });

  describe('Date Alignment', () => {
    it('correctly aligns dates with day headers for October 2022', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      const allCells = screen.getAllByRole('gridcell');
      const octoberFirst = allCells.find(
        (cell) => cell.textContent === '1' && !cell.getAttribute('aria-label')?.includes('other month')
      );
      
      expect(octoberFirst).toBeDefined();
      const grid = octoberFirst?.closest('[role="rowgroup"]');
      const gridCells = Array.from(grid?.querySelectorAll('[role="gridcell"]') || []);
      const octoberFirstIndex = gridCells.indexOf(octoberFirst!);

      expect(octoberFirstIndex).toBe(6);
    });

    it('correctly aligns dates with day headers for March 2020', () => {
      const testDate = new Date(2020, 2, 23);
      render(<Calendar date={testDate} />);

      const allCells = screen.getAllByRole('gridcell');
      const marchFirst = allCells.find(
        (cell) => cell.textContent === '1' && !cell.getAttribute('aria-label')?.includes('other month')
      );

      expect(marchFirst).toBeDefined();
      const grid = marchFirst?.closest('[role="rowgroup"]');
      const gridCells = Array.from(grid?.querySelectorAll('[role="gridcell"]') || []);
      const marchFirstIndex = gridCells.indexOf(marchFirst!);

      expect(marchFirstIndex).toBe(0);
    });
  });

  describe('Edge Cases', () => {
    it('handles dates at the beginning of the month', () => {
      const testDate = new Date(2022, 0, 1);
      render(<Calendar date={testDate} />);

      expect(screen.getByText('January 2022')).toBeInTheDocument();
      const highlightedCell = screen.getByRole('gridcell', { selected: true });
      expect(highlightedCell).toHaveTextContent('1');
      expect(highlightedCell).toHaveAttribute('aria-selected', 'true');
    });

    it('handles dates at the end of the month', () => {
      const testDate = new Date(2022, 0, 31);
      render(<Calendar date={testDate} />);

      expect(screen.getByText('January 2022')).toBeInTheDocument();
      const highlightedCell = screen.getByRole('gridcell', { selected: true });
      expect(highlightedCell).toHaveTextContent('31');
      expect(highlightedCell).toHaveAttribute('aria-selected', 'true');
    });

    it('handles leap year February correctly', () => {
      const testDate = new Date(2020, 1, 29);
      render(<Calendar date={testDate} />);

      expect(screen.getByText('February 2020')).toBeInTheDocument();
      const highlightedCell = screen.getByRole('gridcell', { selected: true });
      expect(highlightedCell).toHaveTextContent('29');
      expect(highlightedCell).toHaveAttribute('aria-selected', 'true');
    });

    it('handles different years correctly', () => {
      const testDate2020 = new Date(2020, 2, 23);
      const { rerender } = render(<Calendar date={testDate2020} />);
      expect(screen.getByText('March 2020')).toBeInTheDocument();

      const testDate2022 = new Date(2022, 9, 3);
      rerender(<Calendar date={testDate2022} />);
      expect(screen.getByText('October 2022')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      const calendar = screen.getByRole('grid');
      expect(calendar).toHaveAttribute('aria-label', 'Calendar for October 2022');
    });

    it('has proper role attributes', () => {
      const testDate = new Date(2022, 9, 3);
      render(<Calendar date={testDate} />);

      expect(screen.getByRole('grid')).toBeInTheDocument();
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getAllByRole('columnheader')).toHaveLength(7);
      expect(screen.getAllByRole('gridcell').length).toBeGreaterThan(0);
    });
  });

  describe('Component Props', () => {
    it('accepts and uses the date prop correctly', () => {
      const testDate = new Date(2023, 5, 15);
      render(<Calendar date={testDate} />);

      expect(screen.getByText('June 2023')).toBeInTheDocument();
      const highlightedCell = screen.getByRole('gridcell', { selected: true });
      expect(highlightedCell).toHaveTextContent('15');
      expect(highlightedCell).toHaveAttribute('aria-selected', 'true');
    });
  });
});
