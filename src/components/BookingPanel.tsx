"use client";

import { useState } from 'react';
import { services } from '@/data/services';
import { useSchedule } from '@/lib/useSchedule';

const professionals = [
  { id: '1', name: 'Julio' },
  { id: '2', name: 'Matheus' },
  { id: '3', name: 'Thiago' },
  { id: '4', name: 'Luan' },
  { id: 'any', name: 'Qualquer Profissional' }
];

export default function BookingPanel() {
  const { isAvailable, getAvailableTimeSlots, saveBooking } = useSchedule();
  
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedProfessional, setSelectedProfessional] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };
  const availableDays = getNextDays();

  const handleNextStep = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && !selectedProfessional) return;
    if (step === 3 && (!selectedDate || !selectedTime)) return;
    setStep(s => s + 1);
  };

  const handleConfirm = () => {
    if (!clientName || !clientPhone) return;
    
    saveBooking({
      serviceId: selectedService,
      professionalId: selectedProfessional,
      date: selectedDate,
      time: selectedTime,
      name: clientName,
      phone: clientPhone
    });
    
    setStep(5);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedService('');
    setSelectedProfessional('');
    setSelectedDate('');
    setSelectedTime('');
    setClientName('');
    setClientPhone('');
  };

  return (
    <section id="booking" className="py-24 bg-surface border-y border-white/5 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Agende seu Horário</h2>
          <div className="w-16 h-1 bg-secondary mx-auto"></div>
        </div>
        
        <div className="bg-primary p-8 md:p-12 border border-white/5 relative overflow-hidden min-h-[400px]">
          
          {/* STEP 1: SERVIÇO */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-xl text-white font-serif mb-6">1. Escolha o Serviço</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {services.map(service => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`w-full text-left p-4 border transition-colors ${
                      selectedService === service.id 
                        ? 'border-secondary bg-secondary/10' 
                        : 'border-white/10 bg-surface hover:border-white/30'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white font-serif">{service.name}</span>
                      <span className="text-text-secondary font-sans text-sm">{service.price}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <button 
                  onClick={handleNextStep}
                  disabled={!selectedService}
                  className="bg-secondary text-white px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PROFISSIONAL */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-xl text-white font-serif mb-6">2. Escolha o Profissional</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {professionals.map(prof => (
                  <button
                    key={prof.id}
                    onClick={() => setSelectedProfessional(prof.id)}
                    className={`w-full text-center p-6 border transition-colors ${
                      selectedProfessional === prof.id 
                        ? 'border-secondary bg-secondary/10 text-white' 
                        : 'border-white/10 bg-surface text-text-secondary hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="font-serif text-lg">{prof.name}</span>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex justify-between">
                <button 
                  onClick={() => setStep(1)}
                  className="text-text-secondary text-sm uppercase tracking-widest hover:text-white transition-colors"
                >
                  Voltar
                </button>
                <button 
                  onClick={handleNextStep}
                  disabled={!selectedProfessional}
                  className="bg-secondary text-white px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DATA E HORA */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-xl text-white font-serif mb-6">3. Escolha Data e Hora</h3>
              
              <div className="mb-6">
                <p className="text-text-secondary text-sm uppercase tracking-widest mb-3">Selecione a Data</p>
                <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
                  {availableDays.map(date => {
                    const d = new Date(date + 'T00:00:00');
                    const dayName = d.toLocaleDateString('pt-BR', { weekday: 'short' });
                    const dayNum = d.getDate();
                    return (
                      <button
                        key={date}
                        onClick={() => { setSelectedDate(date); setSelectedTime(''); }}
                        className={`flex-shrink-0 w-20 py-3 border transition-colors flex flex-col items-center ${
                          selectedDate === date 
                            ? 'border-secondary bg-secondary/10 text-white' 
                            : 'border-white/10 bg-surface text-text-secondary hover:border-white/30'
                        }`}
                      >
                        <span className="text-xs uppercase tracking-wider">{dayName}</span>
                        <span className="text-xl font-serif mt-1">{dayNum}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {selectedDate && (
                <div>
                  <p className="text-text-secondary text-sm uppercase tracking-widest mb-3">Horários Disponíveis</p>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                    {getAvailableTimeSlots(selectedDate).map(time => {
                      // Se for "qualquer um", verifica se tem ALGUM profissional livre
                      let available = false;
                      if (selectedProfessional === 'any') {
                        available = professionals.some(p => p.id !== 'any' && isAvailable(selectedDate, time, p.id));
                      } else {
                        available = isAvailable(selectedDate, time, selectedProfessional);
                      }
                      
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          disabled={!available}
                          className={`py-2 border text-sm transition-colors ${
                            !available 
                              ? 'border-white/5 bg-primary text-white/20 cursor-not-allowed line-through'
                              : selectedTime === time
                                ? 'border-secondary bg-secondary/10 text-white'
                                : 'border-white/10 bg-surface text-text-secondary hover:border-white/30'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-8 flex justify-between">
                <button 
                  onClick={() => setStep(2)}
                  className="text-text-secondary text-sm uppercase tracking-widest hover:text-white transition-colors"
                >
                  Voltar
                </button>
                <button 
                  onClick={handleNextStep}
                  disabled={!selectedDate || !selectedTime}
                  className="bg-secondary text-white px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: DADOS PESSOAIS */}
          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <h3 className="text-xl text-white font-serif mb-6">4. Seus Dados</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-text-secondary text-sm uppercase tracking-widest mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-surface border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-secondary transition-colors"
                    placeholder="Ex: João da Silva"
                  />
                </div>
                <div>
                  <label className="block text-text-secondary text-sm uppercase tracking-widest mb-2">Celular / WhatsApp</label>
                  <input 
                    type="text" 
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full bg-surface border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-secondary transition-colors"
                    placeholder="Ex: (11) 99999-9999"
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <button 
                  onClick={() => setStep(3)}
                  className="text-text-secondary text-sm uppercase tracking-widest hover:text-white transition-colors"
                >
                  Voltar
                </button>
                <button 
                  onClick={handleConfirm}
                  disabled={!clientName || !clientPhone}
                  className="bg-secondary text-white px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: SUCESSO */}
          {step === 5 && (
            <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center justify-center h-full min-h-[300px] text-center">
              <div className="w-16 h-16 rounded-full border-2 border-secondary text-secondary flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl text-white font-serif mb-3">Agendamento Confirmado!</h3>
              <p className="text-text-secondary mb-8">
                Te esperamos no dia <strong className="text-white">{selectedDate.split('-').reverse().join('/')}</strong> às <strong className="text-white">{selectedTime}</strong>.
              </p>
              <button 
                onClick={handleReset}
                className="text-text-secondary text-sm uppercase tracking-widest hover:text-white transition-colors border-b border-transparent hover:border-white"
              >
                Fazer outro agendamento
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
