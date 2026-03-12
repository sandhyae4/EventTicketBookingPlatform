import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const EventList = lazy(() => import('../pages/EventList'));
const EventDetails = lazy(() => import('../pages/EventDetails'));
const SeatSelection = lazy(() => import('../pages/SeatSelection'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const CreateEvent = lazy(() => import('../pages/CreateEvent'));
const MyEvents = lazy(() => import('../pages/MyEvents'));
const MyBookings = lazy(() => import('../pages/MyBookings'));

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

export default function AppRoutes() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<PrivateRoute><EventList /></PrivateRoute>} />
        <Route path="/events/:id" element={<PrivateRoute><EventDetails /></PrivateRoute>} />
        <Route path="/events/:id/seats" element={<PrivateRoute><SeatSelection /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/create-event" element={<PrivateRoute><CreateEvent /></PrivateRoute>} />
        <Route path="/my-events" element={<PrivateRoute><MyEvents /></PrivateRoute>} />
        <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
        <Route path="/" element={<Navigate to="/events" />} />
      </Routes>
    </Suspense>
  );
}
