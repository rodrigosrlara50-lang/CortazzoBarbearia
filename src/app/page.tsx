import Header from '@/components/Header';
import About from '@/components/About';
import ServicesList from '@/components/ServicesList';
import BookingPanel from '@/components/BookingPanel';

export default function Home() {
  return (
    <main className="min-h-screen bg-primary">
      <Header />
      
      {/* Seção Hero Básica */}
      <section className="relative h-screen flex items-center justify-center pt-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1988&auto=format&fit=crop" 
            alt="Cortazzo Barbearia" 
            className="w-full h-full object-cover grayscale opacity-50"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-secondary tracking-[0.3em] uppercase text-sm mb-6 font-sans font-medium">Elevando o seu estilo</h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
            A Experiência Premium que Você Merece
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto font-sans font-light">
            Tradição, precisão e um ambiente pensado exclusivamente para o homem moderno.
          </p>
        </div>
      </section>

      <About />
      <ServicesList />
      <BookingPanel />
      
      <footer className="py-8 text-center text-text-secondary text-sm border-t border-white/5 bg-primary">
        © {new Date().getFullYear()} Cortazzo Barbearia. Todos os direitos reservados.
      </footer>
    </main>
  );
}
