import { useNavigate } from 'react-router-dom';
import { useGetMyBookingsQuery, useCancelBookingMutation } from '../api/apiSlice';

export default function MyBookings() {
  const navigate = useNavigate();
  const { data: bookings, isLoading } = useGetMyBookingsQuery();
  const [cancelBooking] = useCancelBookingMutation();

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId).unwrap();
        alert('Booking cancelled successfully!');
      } catch (error) {
        alert('Failed to cancel booking');
      }
    }
  };

  if (isLoading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/events')} style={styles.backBtn}>← Back to Events</button>
      
      <h2 style={styles.title}>My Bookings</h2>
      
      {bookings && bookings.length > 0 ? (
        <div style={styles.grid}>
          {bookings.map(booking => (
            <div key={booking._id} style={styles.card}>
              {booking.event?.image && (
                <img src={`http://localhost:5000${booking.event.image}`} alt={booking.event.title} style={styles.image} />
              )}
              <div style={styles.content}>
                <h3>{booking.event?.title}</h3>
                <p><strong>Reference:</strong> {booking.bookingReference}</p>
                <p><strong>Date:</strong> {new Date(booking.event?.date).toLocaleDateString()}</p>
                <p><strong>Venue:</strong> {booking.event?.venue}</p>
                <p><strong>Seats:</strong> {booking.seats.join(', ')}</p>
                <p><strong>Total:</strong> ${booking.totalAmount}</p>
                <p style={{...styles.status, color: booking.status === 'confirmed' ? '#28a745' : booking.status === 'cancelled' ? '#dc3545' : '#ffc107'}}>
                  Status: {booking.status.toUpperCase()}
                </p>
                {booking.status === 'confirmed' && (
                  <button onClick={() => handleCancel(booking._id)} style={styles.cancelBtn}>
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.empty}>
          <p>You don't have any bookings yet.</p>
          <button onClick={() => navigate('/events')} style={styles.browseBtn}>
            Browse Events
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)', minHeight: '100vh' },
  backBtn: { padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.3)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', marginBottom: '2rem', backdropFilter: 'blur(10px)', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  title: { color: 'white', fontSize: '2.5rem', marginBottom: '2rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' },
  card: { background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', animation: 'fadeIn 0.6s' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  content: { padding: '1.5rem' },
  status: { fontWeight: 'bold', fontSize: '1.1rem', marginTop: '1rem' },
  cancelBtn: { width: '100%', marginTop: '1rem', padding: '0.75rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  loading: { textAlign: 'center', padding: '3rem', fontSize: '1.5rem', color: 'white' },
  empty: { textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' },
  browseBtn: { marginTop: '1.5rem', padding: '1rem 2rem', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }
};
