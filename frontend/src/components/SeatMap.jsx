import { useBookingStore } from '../store/bookingStore';

export default function SeatMap({ event }) {
  const { selectedSeats, addSeat, removeSeat } = useBookingStore();

  const handleSeatClick = (seat) => {
    if (seat.status === 'booked') return;
    
    if (selectedSeats.includes(seat.seatNumber)) {
      removeSeat(seat.seatNumber, event.price);
    } else {
      addSeat(seat.seatNumber, event.price);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <div style={{...styles.seat, ...styles.available}}></div>
          <span>Available</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.seat, ...styles.selected}}></div>
          <span>Selected</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{...styles.seat, ...styles.booked}}></div>
          <span>Booked</span>
        </div>
      </div>

      <div style={styles.grid}>
        {event.seats?.map((seat) => (
          <div
            key={seat.seatNumber}
            style={{
              ...styles.seat,
              ...(seat.status === 'booked' ? styles.booked : 
                  selectedSeats.includes(seat.seatNumber) ? styles.selected : 
                  styles.available),
              cursor: seat.status === 'booked' ? 'not-allowed' : 'pointer'
            }}
            onClick={() => handleSeatClick(seat)}
          >
            {seat.seatNumber}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  legend: { display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', justifyContent: 'center' },
  legendItem: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '0.5rem' },
  seat: { width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' },
  available: { background: '#e9ecef', border: '2px solid #dee2e6' },
  selected: { background: '#28a745', color: 'white', border: '2px solid #28a745' },
  booked: { background: '#dc3545', color: 'white', border: '2px solid #dc3545' }
};
