import { useNavigate } from 'react-router-dom';

export default function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div 
      style={styles.card} 
      onClick={() => navigate(`/events/${event._id}`)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.25)';
        const img = e.currentTarget.querySelector('img');
        if (img) img.style.transform = 'scale(1.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
        const img = e.currentTarget.querySelector('img');
        if (img) img.style.transform = 'scale(1)';
      }}
    >
      {event.image && (
        <img src={`http://localhost:5000${event.image}`} alt={event.title} style={styles.image} />
      )}
      <div style={styles.content}>
        <h3>{event.title}</h3>
        <p style={styles.category}>{event.category}</p>
        <p style={styles.date}>{new Date(event.date).toLocaleDateString()}</p>
        <p style={styles.venue}>{event.venue}</p>
        <div style={styles.footer}>
          <span style={styles.price}>${event.price}</span>
          <span style={styles.seats}>{event.availableSeats} seats left</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', cursor: 'pointer', transition: 'all 0.4s ease', animation: 'fadeIn 0.6s' },
  image: { width: '100%', height: '220px', objectFit: 'cover', transition: 'transform 0.4s' },
  content: { padding: '1.5rem' },
  category: { color: '#4A90E2', fontSize: '0.85rem', margin: '0.5rem 0', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' },
  date: { fontSize: '0.95rem', margin: '0.5rem 0', color: '#555' },
  venue: { fontSize: '0.95rem', color: '#777', margin: '0.5rem 0' },
  footer: { display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '2px solid #f0f0f0' },
  price: { fontWeight: 'bold', color: '#28a745', fontSize: '1.3rem' },
  seats: { fontSize: '0.9rem', color: '#999', background: '#f8f9fa', padding: '0.25rem 0.75rem', borderRadius: '12px' }
};
