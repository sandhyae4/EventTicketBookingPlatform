import { useBookingStore } from '../store/bookingStore';

export default function BookingSummary({ event, onBook, isBooking }) {
  const { selectedSeats, totalAmount } = useBookingStore();

  return (
    <div style={styles.container}>
      <h3>Booking Summary</h3>
      
      <div style={styles.section}>
        <p><strong>Event:</strong> {event.title}</p>
        <p><strong>Price per seat:</strong> ${event.price}</p>
      </div>

      <div style={styles.section}>
        <p><strong>Selected Seats:</strong></p>
        {selectedSeats.length > 0 ? (
          <div style={styles.seats}>
            {selectedSeats.map(seat => (
              <span key={seat} style={styles.seatTag}>{seat}</span>
            ))}
          </div>
        ) : (
          <p style={styles.empty}>No seats selected</p>
        )}
      </div>

      <div style={styles.total}>
        <strong>Total Amount:</strong>
        <strong>${totalAmount}</strong>
      </div>

      <button
        onClick={onBook}
        disabled={selectedSeats.length === 0 || isBooking}
        style={{
          ...styles.button,
          opacity: selectedSeats.length === 0 || isBooking ? 0.5 : 1,
          cursor: selectedSeats.length === 0 || isBooking ? 'not-allowed' : 'pointer'
        }}
      >
        {isBooking ? 'Processing...' : 'Confirm Booking'}
      </button>
    </div>
  );
}

const styles = {
  container: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', position: 'sticky', top: '2rem' },
  section: { marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' },
  seats: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' },
  seatTag: { background: '#28a745', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.85rem' },
  empty: { color: '#6c757d', fontStyle: 'italic' },
  total: { display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', marginBottom: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '4px' },
  button: { width: '100%', padding: '0.75rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold' }
};
