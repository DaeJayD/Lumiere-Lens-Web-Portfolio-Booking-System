import { CalendarDays, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import AvailabilityCalendar from '../components/AvailabilityCalendar';
import PopImage from '../components/PopImage';

function BookingPage({ onNavigate }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: '', email: '', session: 'Editorial portrait', notes: '' });
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedDate) { setStatus('Choose an available date first.'); return; }
    const payload = { ...form, date: selectedDate, createdAt: new Date().toISOString() };
    try {
      const response = await fetch('http://127.0.0.1:5174/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error('Request failed');
      setStatus('Request received for ' + selectedDate + '.');
    } catch {
      const saved = JSON.parse(localStorage.getItem('bookingRequests') || '[]');
      localStorage.setItem('bookingRequests', JSON.stringify([...saved, payload]));
      setStatus('Request saved locally for ' + selectedDate + '. Start the backend to store it on the server.');
    }
  };

  return (
    <main className="booking-page">
      <section className="booking-intro">
        <p>Booking</p><h1>Reserve a session for portraits, campaigns, beauty, weddings, or live events.</h1>
        <PopImage src="/photos/project-2-shot-4.png" alt="Booking editorial sample" className="booking-photo" />
      </section>
      <section className="booking-panel">
        <AvailabilityCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>Name<input name="name" value={form.name} onChange={updateField} placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required /></label>
          <label>Session<select name="session" value={form.session} onChange={updateField}><option>Editorial portrait</option><option>Beauty campaign</option><option>Model test</option><option>Wedding</option><option>Brand campaign</option><option>Event coverage</option></select></label>
          <label>Preferred date<input name="date" value={selectedDate} readOnly placeholder="Choose from calendar" /></label>
          <label className="wide-field">Notes<textarea name="notes" value={form.notes} onChange={updateField} placeholder="Location, mood, references, timing, and deliverables." /></label>
          <div className="booking-actions"><button type="button" onClick={() => onNavigate('works')}><CalendarDays size={18} />View works</button><button type="submit"><Send size={18} />Send request</button></div>
        </form>
      </section>
      <aside className="booking-card"><Mail size={20} /><p>studio@lumierelens.photo</p><span>{status || 'Replies within 24 hours'}</span></aside>
    </main>
  );
}

export default BookingPage;
