import AdminAuth from "@/components/admin/AdminAuth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-primary flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-surface border-r border-white/5 flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-xl font-serif text-white tracking-widest uppercase">Cortazzo</h2>
          <p className="text-secondary text-xs tracking-[0.2em] mt-1 font-sans">Admin</p>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-2">
          <a href="/admin" className="block px-4 py-3 bg-secondary/10 text-white border-l-2 border-secondary font-sans text-sm tracking-widest uppercase">
            Agenda
          </a>
          <a href="#" className="block px-4 py-3 text-text-secondary hover:text-white hover:bg-white/5 font-sans text-sm tracking-widest uppercase transition-colors border-l-2 border-transparent">
            Serviços
          </a>
          <a href="/" className="block px-4 py-3 text-text-secondary hover:text-white hover:bg-white/5 font-sans text-sm tracking-widest uppercase transition-colors border-l-2 border-transparent mt-8">
            Ver Site
          </a>
        </nav>
      </aside>

      {/* Main Content protected by Auth */}
      <main className="flex-1 overflow-auto">
        <AdminAuth>
          <div className="p-4 md:p-10 max-w-6xl mx-auto">
            {children}
          </div>
        </AdminAuth>
      </main>
    </div>
  );
}
