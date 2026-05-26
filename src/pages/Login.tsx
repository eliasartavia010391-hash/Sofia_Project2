import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { seedFirestore } from '../utils/seedFirebase';

export default function Login() {
  const { loginMock } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: 'CLIENTE' | 'COMERCIO' | 'EMPLEADO') => {
    loginMock(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Bienvenido</h1>
          <p className="text-zinc-500">Seleccione un rol para probar el sistema de autenticación inteligente.</p>
        </div>
        
        <div className="space-y-4 w-full">
          <button onClick={() => handleLogin('CLIENTE')} className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-zinc-200 hover:border-primary hover:bg-primary/5 transition-colors font-semibold">
            <span className="material-symbols-outlined">person</span> Ingresar como Cliente
          </button>
          <button onClick={() => handleLogin('COMERCIO')} className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-zinc-200 hover:border-primary hover:bg-primary/5 transition-colors font-semibold">
            <span className="material-symbols-outlined">storefront</span> Ingresar como Comercio
          </button>
          <button onClick={() => handleLogin('EMPLEADO')} className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-zinc-200 hover:border-primary hover:bg-primary/5 transition-colors font-semibold">
            <span className="material-symbols-outlined">badge</span> Ingresar como Empleado
          </button>
        </div>

        <button 
          onClick={seedFirestore} 
          className="mt-8 text-xs text-primary font-bold hover:text-primary-dim transition-colors py-2 px-4 rounded-full bg-primary/10"
        >
          Inicializar Datos Mock en Firestore
        </button>
      </div>
    </div>
  );
}
