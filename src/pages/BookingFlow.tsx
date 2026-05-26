import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function BookingFlow() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Agendar Cita</h1>
      
      <div className="bg-white p-8 rounded-[2rem] shadow-sm space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Servicio Seleccionado</h2>
          <div className="flex justify-between items-center p-4 border border-zinc-200 rounded-2xl">
            <div>
              <p className="font-bold">Corte Arquitectónico</p>
              <p className="text-sm text-zinc-500">45 mins • Julian Vance</p>
            </div>
            <p className="font-bold text-lg">$75</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Seleccionar Horario</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
            {['10:00 AM', '10:45 AM', '11:30 AM', '1:00 PM', '1:45 PM', '2:30 PM'].map((time) => (
              <button key={time} className="p-3 border border-zinc-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors font-medium">
                {time}
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => navigate('/dashboard')} className="w-full bg-primary text-white font-bold py-4 rounded-full hover:bg-primary-dim transition-colors mt-8">
          Confirmar Reserva
        </button>
      </div>
    </div>
  );
}
