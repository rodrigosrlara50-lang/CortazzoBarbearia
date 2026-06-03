import { useState, useEffect } from 'react';

export interface Booking {
  id: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  name: string;
  phone: string;
}

export function useSchedule() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Carregar os agendamentos salvos no navegador (simulação de banco de dados)
  useEffect(() => {
    const saved = localStorage.getItem('cortazzo_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    }
  }, []);

  // Salvar novo agendamento no localStorage
  const saveBooking = (booking: Omit<Booking, 'id'>) => {
    const newBooking = { ...booking, id: Math.random().toString(36).substr(2, 9) };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('cortazzo_bookings', JSON.stringify(updatedBookings));
    return newBooking;
  };

  // Checar se o horário está disponível
  const isAvailable = (date: string, time: string) => {
    return !bookings.some(b => b.date === date && b.time === time);
  };

  // Gerar os horários dinamicamente de acordo com o dia da semana
  const getAvailableTimeSlots = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00'); // Evitar problema de timezone
    const dayOfWeek = date.getDay(); // 0 = Domingo, 1 = Segunda, etc.
    
    let startHour = 8; // 08:00
    let endHour = 20;  // Padrão 20:00

    if (dayOfWeek === 0) {
      endHour = 12; // Domingo 08:00 as 12:00
    } else if (dayOfWeek === 1 || dayOfWeek === 6) {
      endHour = 19; // Segunda e Sábado 08:00 as 19:00
    }

    const slots: string[] = [];
    for (let h = startHour; h < endHour; h++) {
      slots.push(`${h.toString().padStart(2, '0')}:00`);
      slots.push(`${h.toString().padStart(2, '0')}:30`);
    }
    // Adicionar o horário de fechamento em ponto se necessário, mas geralmente "até as 20h" significa que o último é as 19:30
    
    return slots;
  };

  return { bookings, saveBooking, isAvailable, getAvailableTimeSlots };
}
