import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateEventMutation } from '../api/apiSlice';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [createEvent, { isLoading }] = useCreateEventMutation();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    venue: '',
    category: 'Music',
    totalSeats: 50,
    price: 0
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (image) data.append('image', image);

      await createEvent(data).unwrap();
      alert('Event created successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.data?.message || 'Failed to create event');
    }
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back to Dashboard</button>
      
      <div style={styles.card}>
        <h2 style={styles.title}>Create New Event</h2>
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Event Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
            style={styles.input}
          />
          
          <textarea
            placeholder="Event Description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
            style={{...styles.input, minHeight: '100px'}}
          />
          
          <input
            type="datetime-local"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            required
            style={styles.input}
          />
          
          <input
            type="text"
            placeholder="Venue"
            value={formData.venue}
            onChange={(e) => setFormData({...formData, venue: e.target.value})}
            required
            style={styles.input}
          />
          
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            style={styles.input}
          >
            <option value="Music">Music</option>
            <option value="Sports">Sports</option>
            <option value="Conference">Conference</option>
            <option value="Theater">Theater</option>
            <option value="Comedy">Comedy</option>
          </select>
          
          <input
            type="number"
            placeholder="Total Seats"
            value={formData.totalSeats}
            onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
            required
            min="1"
            style={styles.input}
          />
          
          <input
            type="number"
            placeholder="Price per Ticket"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            required
            min="0"
            step="0.01"
            style={styles.input}
          />
          
          <div style={styles.fileInput}>
            <label style={styles.fileLabel}>Event Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              style={styles.input}
            />
          </div>
          
          <button type="submit" disabled={isLoading} style={styles.submitBtn}>
            {isLoading ? 'Creating...' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '800px', margin: '0 auto', background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)', minHeight: '100vh' },
  backBtn: { padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.3)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', marginBottom: '2rem', backdropFilter: 'blur(10px)', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  card: { background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', animation: 'fadeIn 0.5s' },
  title: { textAlign: 'center', color: '#333', marginBottom: '2rem', fontSize: '2rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  input: { padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' },
  fileInput: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  fileLabel: { fontWeight: '600', color: '#555' },
  submitBtn: { padding: '1rem', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  error: { padding: '1rem', background: '#fee', color: '#c33', borderRadius: '12px', marginBottom: '1rem' }
};
