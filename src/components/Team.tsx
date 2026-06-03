export default function Team() {
  return (
    <section id="team" className="py-24 bg-surface border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative h-[500px] md:h-[600px] bg-primary rounded-sm overflow-hidden border border-white/10 group">
            {/* Overlay sutil escuro que sai no hover */}
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              src="/equipe.jpeg" 
              alt="Equipe Cortazzo Barbearia" 
              className="w-full h-full object-cover opacity-90 transition-all duration-700"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h4 className="text-secondary tracking-[0.2em] uppercase text-sm mb-4 font-sans font-medium">Os Especialistas</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Nossa <span className="text-secondary">Equipe</span>
            </h2>
            <p className="text-text-secondary mb-6 text-lg leading-relaxed">
              O talento e a precisão são as marcas registradas de cada um dos nossos barbeiros. Muito mais do que cortar cabelo e fazer barba, nossos especialistas são treinados para entender o seu estilo e sugerir os melhores tratamentos.
            </p>
            <p className="text-text-secondary mb-10 text-lg leading-relaxed">
              Composta por profissionais renomados como Julio, Matheus, Thiago e Luan, a equipe da Cortazzo Barbearia está sempre atualizada com as maiores tendências de visagismo masculino, sem nunca esquecer o rigor técnico da barbearia clássica.
            </p>

            <a 
              href="#booking" 
              className="inline-block bg-secondary text-white px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors"
            >
              Agendar com a Equipe
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
}
