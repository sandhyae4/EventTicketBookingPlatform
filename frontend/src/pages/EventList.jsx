import { useState } from 'react';
import { useGetEventsQuery } from '../api/apiSlice';
import EventCard from '../components/EventCard';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

export default function EventList() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { data: events, isLoading } = useGetEventsQuery({ search, category });
  const { user, logout } = useAuth();

  if (isLoading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Event Booking Platform</h1>
        <div style={styles.nav}>
          <span>Welcome, {user?.name}</span>
          {user?.role === 'organizer' && (
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          )}
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>
      </header>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
          <option value="">All Categories</option>
          <option value="Music">Music</option>
          <option value="Sports">Sports</option>
          <option value="Conference">Conference</option>
          <option value="Theater">Theater</option>
        </select>
      </div>

      <div style={styles.grid}>
        {events?.map(event => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1400px', margin: '0 auto', background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', background: 'rgba(255,255,255,0.2)', padding: '1.5rem', borderRadius: '20px', backdropFilter: 'blur(10px)', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' },
  nav: { display: 'flex', gap: '1.5rem', alignItems: 'center', color: 'white' },
  link: { color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', transition: 'all 0.3s', fontWeight: '500' },
  logoutBtn: { padding: '0.75rem 1.5rem', background: 'rgba(220,53,69,0.9)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  filters: { display: 'flex', gap: '1rem', marginBottom: '2rem' },
  input: { flex: 1, padding: '1rem', border: 'none', borderRadius: '15px', fontSize: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', transition: 'all 0.3s' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' },
  loading: { textAlign: 'center', padding: '3rem', fontSize: '1.5rem', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }
};
