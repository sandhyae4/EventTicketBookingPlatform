import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'attendee'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      const data = await register(formData);
      setSuccess(data.message);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register</h2>
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
            style={styles.input}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            style={styles.input}
          />
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            style={styles.input}
          >
            <option value="attendee">Attendee</option>
            <option value="organizer">Organizer</option>
          </select>
          <button type="submit" style={styles.button}>Register</button>
        </form>
        <p style={styles.link}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)' },
  card: { background: 'white', padding: '3rem', borderRadius: '25px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', width: '450px', animation: 'slideIn 0.5s' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  input: { padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' },
  button: { padding: '1rem', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
  error: { padding: '1rem', background: '#fee', color: '#c33', borderRadius: '12px', marginBottom: '1rem', border: '1px solid #fcc', animation: 'shake 0.5s' },
  success: { padding: '1rem', background: '#d4edda', color: '#155724', borderRadius: '12px', marginBottom: '1rem', border: '1px solid #c3e6cb', animation: 'fadeIn 0.5s' },
  link: { textAlign: 'center', marginTop: '1.5rem', color: '#555' }
};
