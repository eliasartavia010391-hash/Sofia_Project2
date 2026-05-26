import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-100">
      <nav className="flex items-center justify-between px-6 py-4 max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-zinc-900">
          The Lucid Curator
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-violet-600 font-semibold border-b-2 border-violet-600 transition-colors duration-200">Explorar</Link>
          <Link to="/" className="text-zinc-600 hover:text-violet-500 transition-colors duration-200">Expertos</Link>
          <Link to="/" className="text-zinc-600 hover:text-violet-500 transition-colors duration-200">Filosofía</Link>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden md:block text-sm font-medium text-zinc-600">Hola, {user.name}</span>
              <button onClick={() => navigate('/dashboard')} className="text-zinc-600 font-medium hover:text-violet-500 transition-colors px-4 py-2">
                Panel
              </button>
              <button onClick={logout} className="bg-surface-container-high text-on-surface-variant px-6 py-2.5 rounded-full font-semibold scale-95 hover:bg-surface-dim transition-all">
                Salir
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="hidden sm:block px-4 py-2 text-zinc-600 font-medium hover:text-violet-500 transition-colors duration-200">
                Iniciar Sesión
              </button>
              <button onClick={() => navigate('/login')} className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-semibold scale-95 hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
                Regístrate
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
