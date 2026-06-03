export default function Header() {
  return (
    <header className="w-full border-b border-white/5 bg-primary/80 backdrop-blur-md fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0">
            <h1 className="font-serif text-2xl tracking-widest uppercase">
              Cortazzo <span className="text-secondary block text-xs tracking-[0.3em] mt-1 font-sans">Barbearia</span>
            </h1>
          </div>
          
          <nav className="hidden md:flex space-x-10">
            <a href="#services" className="text-text-primary hover:text-white transition-colors text-sm uppercase tracking-widest">Serviços</a>
            <a href="#about" className="text-text-primary hover:text-white transition-colors text-sm uppercase tracking-widest">Sobre</a>
          </nav>
          
          <div>
            <a 
              href="#booking" 
              className="bg-secondary text-white px-6 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors"
            >
              Agendar Horário
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
