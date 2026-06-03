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
    
    setBlockDate("");
    setBlockTime("");
    setBlockProf("");
  };

  const getServiceName = (id: string) => {
    if (id === "bloqueio_manual") return "Bloqueio Manual";
    return services.find(s => s.id === id)?.name || id;
  };

  const getProfName = (id: string) => {
    return professionals.find(p => p.id === id)?.name || id;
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Painel Principal - Tabela de Agendamentos */}
        <div className="lg:col-span-2 bg-surface border border-white/5 p-6 rounded-sm">
          <h2 className="text-xl font-serif text-white mb-6">Próximos Agendamentos</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-text-secondary text-xs uppercase tracking-widest">
                  <th className="pb-4 pr-4 font-medium">Data / Hora</th>
                  <th className="pb-4 px-4 font-medium">Cliente</th>
                  <th className="pb-4 px-4 font-medium">Profissional</th>
                  <th className="pb-4 px-4 font-medium">Serviço</th>
                  <th className="pb-4 pl-4 font-medium text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {sortedBookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-text-secondary">Nenhum agendamento encontrado no sistema.</td>
                  </tr>
                ) : (
                  sortedBookings.map((b) => (
                    <tr key={b.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 pr-4">
                        <span className="text-white block">{b.date.split('-').reverse().join('/')}</span>
                        <span className="text-text-secondary text-xs">{b.time}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-white block">{b.name}</span>
                        <span className="text-text-secondary text-xs">{b.phone}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="bg-primary px-2 py-1 rounded text-xs border border-white/10 text-text-primary">
                          {getProfName(b.professionalId)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={b.serviceId === 'bloqueio_manual' ? 'text-secondary font-medium' : 'text-text-secondary'}>
                          {getServiceName(b.serviceId)}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <button 
                          onClick={() => removeBooking(b.id)}
                          className="text-secondary hover:text-white transition-colors text-xs uppercase tracking-widest"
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

        {/* Sidebar Direita - Bloqueio de Horário */}
        <div className="space-y-8">
          
          <div className="bg-primary border border-secondary/20 p-6 rounded-sm">
            <h2 className="text-lg font-serif text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Bloquear Horário
            </h2>
            <p className="text-text-secondary text-xs mb-6">Use esta ferramenta para fechar horários na agenda dos profissionais manualmente.</p>
            
            <form onSubmit={handleBlockSlot} className="space-y-4">
              <div>
                <label className="block text-text-secondary text-xs uppercase tracking-widest mb-1">Profissional</label>
                <select 
                  value={blockProf} 
                  onChange={e => setBlockProf(e.target.value)}
                  className="w-full bg-surface border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-secondary"
                >
                  <option value="">Selecione...</option>
                  {professionals.filter(p => p.id !== 'any').map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-text-secondary text-xs uppercase tracking-widest mb-1">Data</label>
                <input 
                  type="date" 
                  value={blockDate}
                  onChange={e => { setBlockDate(e.target.value); setBlockTime(""); }}
                  className="w-full bg-surface border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-secondary"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {blockDate && blockProf && (
                <div>
                  <label className="block text-text-secondary text-xs uppercase tracking-widest mb-1">Horário</label>
                  <select 
                    value={blockTime} 
                    onChange={e => setBlockTime(e.target.value)}
                    className="w-full bg-surface border border-white/10 text-white px-3 py-2 text-sm focus:outline-none focus:border-secondary"
                  >
                    <option value="">Selecione...</option>
                    {getAvailableTimeSlots(blockDate).filter(time => isAvailable(blockDate, time, blockProf)).map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              )}

              <button 
                type="submit"
                disabled={!blockDate || !blockTime || !blockProf}
                className="w-full bg-surface border border-secondary/50 text-secondary hover:bg-secondary hover:text-white px-4 py-2 text-xs uppercase tracking-widest transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Efetuar Bloqueio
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
