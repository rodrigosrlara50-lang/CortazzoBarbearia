export default function About() {
  return (
    <section id="about" className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h4 className="text-secondary tracking-[0.2em] uppercase text-sm mb-4 font-sans font-medium">Nossa História</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              De Jullios Barber para <span className="text-secondary">Cortazzo</span>
            </h2>
            <p className="text-text-secondary mb-6 text-lg leading-relaxed">
              Evoluímos. A essência do atendimento impecável que você já conhecia na Jullios Barber agora ganha uma nova identidade, mais sofisticada, moderna e focada em proporcionar uma experiência verdadeiramente premium.
            </p>
            <p className="text-text-secondary mb-10 text-lg leading-relaxed">
              A Cortazzo Barbearia nasce com o propósito de elevar o seu estilo. Cada detalhe do nosso novo espaço foi pensado para o seu conforto máximo.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface flex items-center justify-center rounded-sm border border-white/5">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <span className="text-white font-sans text-sm tracking-wide">Wi-Fi Exclusivo</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface flex items-center justify-center rounded-sm border border-white/5">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <span className="text-white font-sans text-sm tracking-wide">Bar & Café</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface flex items-center justify-center rounded-sm border border-white/5">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <span className="text-white font-sans text-sm tracking-wide">Estacionamento</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface flex items-center justify-center rounded-sm border border-white/5">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <span className="text-white font-sans text-sm tracking-wide">Ambiente Premium</span>
              </div>
            </div>
          </div>
          
          <div className="relative h-[600px] bg-surface rounded-sm overflow-hidden border border-white/10 group">
            {/* Imagem Placeholder de Barbearia Premium */}
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
              alt="Ambiente da Cortazzo Barbearia" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
