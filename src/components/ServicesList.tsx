import { services } from '@/data/services';

export default function ServicesList() {
  return (
    <section id="services" className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Nossos Serviços</h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            A maestria do corte aliada a um ambiente exclusivo. Confira nossa carta de serviços.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-surface hover:bg-surface-hover p-5 border border-white/5 transition-colors duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-2 gap-2">
                  <h3 className="text-lg font-serif text-white group-hover:text-secondary transition-colors leading-tight">{service.name}</h3>
                  <span className="text-sm font-sans text-secondary whitespace-nowrap">{service.price}</span>
                </div>
                {service.description && (
                  <p className="text-text-secondary mb-4 text-xs leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                )}
              </div>
              <div className="flex items-center text-xs text-text-secondary/70 tracking-widest uppercase mt-auto pt-2 border-t border-white/5">
                <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {service.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
