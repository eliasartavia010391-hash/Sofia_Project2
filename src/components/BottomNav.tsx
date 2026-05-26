import { Link } from 'react-router-dom';

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 md:hidden bg-white/80 backdrop-blur-2xl border-t border-zinc-100 z-50">
      <Link to="/" className="flex flex-col items-center justify-center bg-violet-50 text-violet-700 rounded-xl px-3 py-1 scale-95 duration-150">
        <span className="material-symbols-outlined">home</span>
        <span className="text-[10px] font-medium">Inicio</span>
      </Link>
      <Link to="/" className="flex flex-col items-center justify-center text-zinc-500 hover:bg-zinc-50 px-3 py-1">
        <span className="material-symbols-outlined">search</span>
        <span className="text-[10px] font-medium">Buscar</span>
      </Link>
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-zinc-500 hover:bg-zinc-50 px-3 py-1">
        <span className="material-symbols-outlined">calendar_today</span>
        <span className="text-[10px] font-medium">Reservas</span>
      </Link>
      <Link to="/dashboard" className="flex flex-col items-center justify-center text-zinc-500 hover:bg-zinc-50 px-3 py-1">
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-medium">Perfil</span>
      </Link>
    </nav>
  );
}
