import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetEventQuery, useCreateBookingMutation } from '../api/apiSlice';
import { useBookingStore } from '../store/bookingStore';
import SeatMap from '../components/SeatMap';
import BookingSummary from '../components/BookingSummary';
import { io } from 'socket.io-client';

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: event, isLoading, refetch } = useGetEventQuery(id);
  const [createBooking, { isLoading: isBooking }] = useCreateBookingMutation();
  const { selectedSeats, clearSeats } = useBookingStore();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);
    
    newSocket.emit('join-event', id);
    
    newSocket.on('seat-updated', () => {
      refetch();
    });

    return () => newSocket.close();
  }, [id, refetch]);

  const handleBooking = async () => {
    try {
      const bookingData = {
        eventId: id,
        seats: selectedSeats,
        idempotencyKey: crypto.randomUUID()
      };
      
      const result = await createBooking(bookingData).unwrap();
      alert(`Booking created! Reference: ${result.bookingReference}`);
      clearSeats();
      navigate('/events');
    } catch (error) {
      alert(error.data?.message || 'Booking failed');
    }
  };

  if (isLoading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(`/events/${id}`)} style={styles.backBtn}>← Back</button>
      
      <h2>Select Your Seats</h2>
      <p>{event.title} - ${event.price} per seat</p>

      <div style={styles.content}>
        <SeatMap event={event} />
        <BookingSummary 
          event={event} 
          onBook={handleBooking} 
          isBooking={isBooking}
        />
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
  backBtn: { padding: '0.5rem 1rem', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '1rem' },
  content: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '2rem' },
  loading: { textAlign: 'center', padding: '2rem' }
};
