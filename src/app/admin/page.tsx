"use client";

import { useState } from "react";
import { useSchedule } from "@/lib/useSchedule";
import { services } from "@/data/services";

const professionals = [
  { id: '1', name: 'Julio' },
  { id: '2', name: 'Matheus' },
  { id: '3', name: 'Thiago' },
  { id: '4', name: 'Luan' },
  { id: 'any', name: 'Qualquer Profissional' }
];

export default function AdminDashboard() {
  const { bookings, saveBooking, removeBooking, getAvailableTimeSlots, isAvailable } = useSchedule();
  
  // Estados para bloqueio manual
  const [blockDate, setBlockDate] = useState("");
  const [blockTime, setBlockTime] = useState("");
  const [blockProf, setBlockProf] = useState("");

  const handleBlockSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockDate || !blockTime || !blockProf) return;
    
    saveBooking({
      serviceId: "bloqueio_manual",
      professionalId: blockProf,
      date: blockDate,
      time: blockTime,
      name: "BLOQUEADO (Admin)",
      phone: "-"
    });
    
    // Limpa apenas a hora para facilitar bloqueios em sequência
    setBlockTime("");
  };

  const getServiceName = (id: string) => {
    if (id === "bloqueio_manual") return "Bloqueio Manual";
    return services.find(s => s.id === id)?.name || id;
  };

  const getProfName = (id: string) => {
    return professionals.find(p => p.id === id)?.name || id;
  };

  // Gerador de link do WhatsApp
  const getWhatsAppLink = (b: any) => {
    const cleanPhone = b.phone.replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.startsWith('55') ? cleanPhone : (cleanPhone.length >= 10 ? `55${cleanPhone}` : cleanPhone);
    const dateFormatted = b.date.split('-').reverse().join('/');
    const profName = getProfName(b.professionalId);
    const serviceName = getServiceName(b.serviceId);
    
    const message = `Olá ${b.name}, aqui é da Cortazzo Barbearia! Seu agendamento para *${serviceName}* com *${profName}* no dia *${dateFormatted}* às *${b.time}* está confirmado. Te esperamos!`;
    return `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(message)}`;
  };

  // Ordenar bookings por data e hora (mais recentes/próximos primeiro)
  const sortedBookings = [...bookings].sort((a, b) => {
    return new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime();
  });

  return (
    <div className="space-y-10">
      
      {/* Cabeçalho do Dashboard */}
      <div>
        <h1 className="text-3xl font-serif text-white mb-2">Visão Geral</h1>
        <p className="text-text-secondary">Acompanhe os agendamentos e gerencie a disponibilidade da equipe.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Painel Principal - Tabela de Agendamentos */}
        <div className="xl:col-span-2 bg-surface border border-white/5 p-6 rounded-sm">
          <h2 className="text-xl font-serif text-white mb-6">Próximos Agendamentos</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/5 text-text-secondary text-xs uppercase tracking-widest">
                  <th className="pb-4 pr-4 font-medium">Data / Hora</th>
                  <th className="pb-4 px-4 font-medium">Cliente & Contato</th>
                  <th className="pb-4 px-4 font-medium">Equipe / Serviço</th>
                  <th className="pb-4 pl-4 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {sortedBookings.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-text-secondary">Nenhum agendamento encontrado no sistema.</td>
                  </tr>
                ) : (
                  sortedBookings.map((b) => (
                    <tr key={b.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 pr-4 align-top">
                        <span className="text-white block font-medium">{b.date.split('-').reverse().join('/')}</span>
                        <span className="text-secondary font-serif text-lg">{b.time}</span>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span className="text-white block mb-1">{b.name}</span>
                        {b.serviceId !== 'bloqueio_manual' && (
                          <div className="flex items-center gap-2">
                            <span className="text-text-secondary text-xs font-mono">{b.phone}</span>
                            <a 
                              href={getWhatsAppLink(b)} 
                              target="_blank" 
                              rel="noreferrer"
                              className="text-[#25D366] hover:text-[#128C7E] flex items-center gap-1 text-[10px] uppercase tracking-widest bg-[#25D366]/10 px-2 py-1 rounded transition-colors"
                              title="Enviar confirmação no WhatsApp"
                            >
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                              </svg>
                              Confirmar
                            </a>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span className="bg-primary px-2 py-1 rounded text-xs border border-white/10 text-text-primary inline-block mb-2">
                          {getProfName(b.professionalId)}
                        </span>
                        <span className={`block text-xs ${b.serviceId === 'bloqueio_manual' ? 'text-secondary font-medium' : 'text-text-secondary'}`}>
                          {getServiceName(b.serviceId)}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right align-top">
                        <button 
                          onClick={() => removeBooking(b.id)}
                          className="text-text-secondary hover:text-secondary transition-colors text-xs uppercase tracking-widest border border-transparent hover:border-secondary px-2 py-1"
                        >
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Direita - Bloqueio de Horário Visual */}
        <div className="space-y-8">
          
          <div className="bg-primary border border-secondary/20 p-6 rounded-sm">
            <h2 className="text-lg font-serif text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Bloquear Horários
            </h2>
            <p className="text-text-secondary text-xs mb-6">Feche horários específicos (ex: almoço, folga) na agenda de um profissional.</p>
            
            <form onSubmit={handleBlockSlot} className="space-y-5">
              <div>
                <label className="block text-text-secondary text-xs uppercase tracking-widest mb-2">1. Profissional</label>
                <select 
                  value={blockProf} 
                  onChange={e => { setBlockProf(e.target.value); setBlockTime(""); }}
                  className="w-full bg-surface border border-white/10 text-white px-3 py-3 text-sm focus:outline-none focus:border-secondary transition-colors"
                >
                  <option value="">Selecione...</option>
                  {professionals.filter(p => p.id !== 'any').map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-text-secondary text-xs uppercase tracking-widest mb-2">2. Data</label>
                <input 
                  type="date" 
                  value={blockDate}
                  onChange={e => { setBlockDate(e.target.value); setBlockTime(""); }}
                  className="w-full bg-surface border border-white/10 text-white px-3 py-3 text-sm focus:outline-none focus:border-secondary transition-colors"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Grid Visual de Horários para Bloqueio */}
              <div>
                <label className="block text-text-secondary text-xs uppercase tracking-widest mb-2">
                  3. Selecione o Horário
                </label>
                {!blockDate || !blockProf ? (
                  <div className="text-xs text-text-secondary bg-surface p-3 border border-white/5 text-center">
                    Selecione o profissional e a data primeiro.
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                    {getAvailableTimeSlots(blockDate).map(time => {
                      const available = isAvailable(blockDate, time, blockProf);
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => available ? setBlockTime(time) : null}
                          disabled={!available}
                          className={`py-2 border text-xs transition-colors ${
                            !available 
                              ? 'border-white/5 bg-surface text-white/20 cursor-not-allowed line-through'
                              : blockTime === time
                                ? 'border-secondary bg-secondary/20 text-white'
                                : 'border-white/10 bg-surface text-text-secondary hover:border-white/30'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button 
                type="submit"
                disabled={!blockDate || !blockTime || !blockProf}
                className="w-full bg-surface border border-secondary/50 text-secondary hover:bg-secondary hover:text-white px-4 py-3 text-sm uppercase tracking-widest transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Bloquear {blockTime ? blockTime : 'Horário'}
              </button>
            </form>
          </div>

          <div className="bg-surface border border-white/5 p-6 rounded-sm flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-xs uppercase tracking-widest mb-1">Total de Registros</p>
              <p className="text-3xl font-serif text-white">{bookings.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full border border-white/5 text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
