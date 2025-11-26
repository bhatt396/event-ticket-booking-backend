import React, { useEffect, useState } from 'react';
import { eventAPI, bookingAPI } from '../services/api';

export default function EventList({ user }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingStatus, setBookingStatus] = useState({});

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventAPI.getAll();
      setEvents(response.data || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load events');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookEvent = async (eventId) => {
    if (!user) {
      alert('Please log in to book an event');
      return;
    }

    try {
      setBookingStatus((prev) => ({ ...prev, [eventId]: 'loading' }));
      await bookingAPI.create({
        eventId,
        userId: user.id,
      });
      setBookingStatus((prev) => ({ ...prev, [eventId]: 'success' }));
      setTimeout(() => {
        setBookingStatus((prev) => ({ ...prev, [eventId]: null }));
      }, 3000);
    } catch (err) {
      setBookingStatus((prev) => ({ ...prev, [eventId]: 'error' }));
      setTimeout(() => {
        setBookingStatus((prev) => ({ ...prev, [eventId]: null }));
      }, 3000);
    }
  };

  if (loading) return <div className="loading">Loading events...</div>;
  if (error) return <div className="error-msg">{error}</div>;
  if (events.length === 0) {
    return (
      <div className="empty-state">
        <h3>No events available</h3>
        <p>Check back later for upcoming events!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#667eea' }}>Available Events</h2>
      <div className="event-list">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <h3>{event.title}</h3>
            <p>{event.description || 'No description'}</p>
            <div className="event-date">
              📅 {new Date(event.date).toLocaleDateString()}
            </div>
            {event.organizer && (
              <div className="event-organizer">
                👤 Organizer: {event.organizer.name || event.organizer.email}
              </div>
            )}
            <button
              className="book-btn"
              onClick={() => handleBookEvent(event.id)}
              disabled={bookingStatus[event.id] === 'loading'}
            >
              {bookingStatus[event.id] === 'loading' ? 'Booking...' : 'Book Now'}
            </button>
            {bookingStatus[event.id] === 'success' && (
              <div className="success-msg" style={{ marginTop: '10px' }}>
                ✓ Booked successfully!
              </div>
            )}
            {bookingStatus[event.id] === 'error' && (
              <div className="error-msg" style={{ marginTop: '10px' }}>
                ✗ Booking failed
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
