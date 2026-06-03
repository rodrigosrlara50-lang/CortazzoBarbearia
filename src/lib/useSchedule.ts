import { useState, useEffect } from 'react';

export interface Booking {
  id: string;
  serviceId: string;
  professionalId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  name: string;
  phone: string;
}

export function useSchedule() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('cortazzo_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    }
  }, []);

  const saveBooking = (booking: Omit<Booking, 'id'>) => {
    const newBooking = { ...booking, id: Math.random().toString(36).substr(2, 9) };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('cortazzo_bookings', JSON.stringify(updatedBookings));
    return newBooking;
  };

  const removeBooking = (id: string) => {
    const updatedBookings = bookings.filter(b => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem('cortazzo_bookings', JSON.stringify(updatedBookings));
  };

  // Checar se o horário está disponível PARA AQUELE PROFISSIONAL
  const isAvailable = (date: string, time: string, professionalId: string) => {
    return !bookings.some(b => b.date === date && b.time === time && b.professionalId === professionalId);
  };

  const getAvailableTimeSlots = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    const dayOfWeek = date.getDay();
    
    let startHour = 8;
    let endHour = 20;

    if (dayOfWeek === 0) {
      endHour = 12;
    } else if (dayOfWeek === 1 || dayOfWeek === 6) {
      endHour = 19;
    }

    const slots: string[] = [];
    for (let h = startHour; h < endHour; h++) {
      slots.push(`${h.toString().padStart(2, '0')}:00`);
      slots.push(`${h.toString().padStart(2, '0')}:30`);
    }
    
    return slots;
  };

  return { bookings, saveBooking, removeBooking, isAvailable, getAvailableTimeSlots };
}
