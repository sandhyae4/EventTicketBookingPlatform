import { useParams, useNavigate } from 'react-router-dom';
import { useGetEventQuery } from '../api/apiSlice';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: event, isLoading } = useGetEventQuery(id);

  if (isLoading) return <div style={styles.loading}>Loading...</div>;
  if (!event) return <div>Event not found</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/events')} style={styles.backBtn}>← Back</button>
      
      <div style={styles.content}>
        {event.image && (
          <img src={`http://localhost:5000${event.image}`} alt={event.title} style={styles.image} />
        )}
        
        <h1>{event.title}</h1>
        <p style={styles.category}>{event.category}</p>
        <p>{event.description}</p>
        
        <div style={styles.details}>
          <div><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</div>
          <div><strong>Venue:</strong> {event.venue}</div>
          <div><strong>Price:</strong> ${event.price}</div>
          <div><strong>Available Seats:</strong> {event.availableSeats} / {event.totalSeats}</div>
        </div>

        {event.availableSeats > 0 ? (
          <button onClick={() => navigate(`/events/${id}/seats`)} style={styles.bookBtn}>
            Book Tickets
          </button>
        ) : (
          <button disabled style={styles.soldOutBtn}>Sold Out</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '800px', margin: '0 auto' },
  backBtn: { padding: '0.5rem 1rem', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '1rem' },
  content: { background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  image: { width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' },
  category: { color: '#6c757d', fontSize: '0.9rem', marginBottom: '1rem' },
  details: { background: '#f8f9fa', padding: '1rem', borderRadius: '4px', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  bookBtn: { marginTop: '1rem', padding: '0.75rem 2rem', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', width: '100%' },
  soldOutBtn: { marginTop: '1rem', padding: '0.75rem 2rem', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', width: '100%' },
  loading: { textAlign: 'center', padding: '2rem' }
};
