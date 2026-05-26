export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 bg-zinc-50 border-t border-zinc-100 hidden md:block">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <div className="text-lg font-bold">The Lucid Curator</div>
          <p className="text-sm text-zinc-500 max-w-xs">Curando a los profesionales de servicios más excepcionales del mundo en una experiencia perfecta.</p>
        </div>
        <div>
          <h4 className="font-bold text-zinc-900 mb-4">Marketplace</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><a href="#" className="hover:text-violet-600 transition-colors">Explorar Categorías</a></li>
            <li><a href="#" className="hover:text-violet-600 transition-colors">Nuestros Expertos</a></li>
            <li><a href="#" className="hover:text-violet-600 transition-colors">Nuevos Listados</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-zinc-900 mb-4">Conectar</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><a href="#" className="hover:text-violet-600 transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-violet-600 transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-violet-600 transition-colors">Twitter</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-zinc-900 mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><a href="#" className="hover:text-violet-600 transition-colors">Términos de Servicio</a></li>
            <li><a href="#" className="hover:text-violet-600 transition-colors">Política de Privacidad</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between gap-4">
        <p className="text-sm text-zinc-500">© 2024 The Lucid Curator. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <span className="text-xs text-zinc-400">Español (LATAM)</span>
          <span className="text-xs text-zinc-400">USD</span>
        </div>
      </div>
    </footer>
  );
}
