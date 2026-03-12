import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password);
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p style={styles.link}>
          Don't have an account? <Link to="/register">Register</Link>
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
  link: { textAlign: 'center', marginTop: '1.5rem', color: '#555' }
};
