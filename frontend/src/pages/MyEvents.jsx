import { useNavigate } from 'react-router-dom';
import { useGetMyEventsQuery, useDeleteEventMutation } from '../api/apiSlice';
import EventCard from '../components/EventCard';

export default function MyEvents() {
  const navigate = useNavigate();
  const { data: events, isLoading } = useGetMyEventsQuery();
  const [deleteEvent] = useDeleteEventMutation();

  const handleDelete = async (eventId, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(eventId).unwrap();
        alert('Event deleted successfully!');
      } catch (error) {
        alert('Failed to delete event');
      }
    }
  };

  if (isLoading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back to Dashboard</button>
      
      <h2 style={styles.title}>My Events</h2>
      
      {events && events.length > 0 ? (
        <div style={styles.grid}>
          {events.map(event => (
            <div key={event._id} style={styles.eventWrapper}>
              <EventCard event={event} />
              <button 
                onClick={(e) => handleDelete(event._id, e)} 
                style={styles.deleteBtn}
              >
                🗑️ Delete Event
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.empty}>
          <p>You haven't created any events yet.</p>
          <button onClick={() => navigate('/create-event')} style={styles.createBtn}>
            Create Your First Event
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
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' },
  eventWrapper: { position: 'relative' },
  deleteBtn: { width: '100%', marginTop: '0.5rem', padding: '0.75rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  loading: { textAlign: 'center', padding: '3rem', fontSize: '1.5rem', color: 'white' },
  empty: { textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' },
  createBtn: { marginTop: '1.5rem', padding: '1rem 2rem', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }
};
