import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { availability } from '../data/availability';

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
const dayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' });

function formatDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function AvailabilityCalendar({ selectedDate, onSelectDate }) {
  const [visibleMonth, setVisibleMonth] = useState(new Date(availability.year, availability.month, 1));
  const booked = useMemo(() => new Set(availability.bookedDates), []);
  const held = useMemo(() => new Set(availability.heldDates), []);

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = firstDay.getDay();
  const weekdays = Array.from({ length: 7 }, (_, index) => dayFormatter.format(new Date(2026, 5, index + 7)));
  const cells = [
    ...Array.from({ length: leadingBlanks }, (_, index) => ({ key: `blank-${index}`, blank: true })),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const value = formatDate(year, month, day);
      const isBooked = booked.has(value);
      const isHeld = held.has(value);
      return {
        key: value,
        day,
        value,
        status: isBooked ? 'booked' : isHeld ? 'held' : 'available',
        disabled: isBooked
      };
    })
  ];

  const moveMonth = (direction) => {
    setVisibleMonth(new Date(year, month + direction, 1));
  };

  return (
    <section className="calendar-panel" aria-label="Booking availability calendar">
      <div className="calendar-head">
        <button type="button" onClick={() => moveMonth(-1)} aria-label="Previous month">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <h2>{monthFormatter.format(visibleMonth)}</h2>
        <button type="button" onClick={() => moveMonth(1)} aria-label="Next month">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="calendar-weekdays">
        {weekdays.map((weekday) => <span key={weekday}>{weekday}</span>)}
      </div>
      <div className="calendar-grid">
        {cells.map((cell) => (
          cell.blank ? (
            <span className="calendar-day calendar-day--blank" key={cell.key} />
          ) : (
            <button
              className={`calendar-day calendar-day--${cell.status} ${selectedDate === cell.value ? 'selected' : ''}`}
              disabled={cell.disabled}
              key={cell.key}
              onClick={() => onSelectDate(cell.value)}
              type="button"
            >
              <span>{cell.day}</span>
              <small>{cell.status}</small>
            </button>
          )
        ))}
      </div>
      <div className="calendar-legend" aria-label="Calendar legend">
        <span><i className="available-dot" /> Available</span>
        <span><i className="held-dot" /> Tentative</span>
        <span><i className="booked-dot" /> Booked</span>
      </div>
    </section>
  );
}

export default AvailabilityCalendar;
