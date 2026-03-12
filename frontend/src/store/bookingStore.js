import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  selectedSeats: [],
  eventId: null,
  totalAmount: 0,
  
  setEventId: (id) => set({ eventId: id }),
  
  addSeat: (seat, price) => set((state) => ({
    selectedSeats: [...state.selectedSeats, seat],
    totalAmount: state.totalAmount + price
  })),
  
  removeSeat: (seat, price) => set((state) => ({
    selectedSeats: state.selectedSeats.filter(s => s !== seat),
    totalAmount: state.totalAmount - price
  })),
  
  clearSeats: () => set({ selectedSeats: [], totalAmount: 0, eventId: null })
}));
