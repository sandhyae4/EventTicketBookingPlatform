import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (user?.role !== 'organizer') {
    return <div style={styles.denied}>Access denied. Organizer role required.</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎭 Organizer Dashboard</h1>
        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </div>
      
      <div style={styles.grid}>
        <div style={styles.card} onClick={() => navigate('/create-event')} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}>
          <div style={styles.icon}>➕</div>
          <h3>Create Event</h3>
          <p>Add a new event with seats and pricing</p>
        </div>
        
        <div style={styles.card} onClick={() => navigate('/events')} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}>
          <div style={styles.icon}>📋</div>
          <h3>View Events</h3>
          <p>Browse all available events</p>
        </div>
        
        <div style={styles.card} onClick={() => navigate('/my-events')} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}>
          <div style={styles.icon}>🎫</div>
          <h3>My Events</h3>
          <p>Manage your created events</p>
        </div>
        
        <div style={styles.card} onClick={() => navigate('/my-bookings')} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}>
          <div style={styles.icon}>🎟️</div>
          <h3>My Bookings</h3>
          <p>View and cancel your bookings</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto', background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' },
  title: { color: 'white', fontSize: '2.5rem', margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.2)' },
  logoutBtn: { padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.3)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' },
  card: { background: 'white', padding: '2.5rem', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', cursor: 'pointer', transition: 'all 0.4s ease', textAlign: 'center', animation: 'slideUp 0.5s' },
  icon: { fontSize: '3rem', marginBottom: '1rem', transition: 'transform 0.3s' },
  denied: { textAlign: 'center', padding: '3rem', fontSize: '1.5rem', color: '#c33' }
};
