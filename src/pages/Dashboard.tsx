import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  if (user.role === 'CLIENTE') return <CustomerDashboard />;
  if (user.role === 'COMERCIO') return <MerchantDashboard />;
  if (user.role === 'EMPLEADO') return <EmployeeDashboard />;

  return null;
}

function CustomerDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Mi Perfil</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-primary/10 p-6 rounded-3xl border border-primary/20">
          <h3 className="font-bold text-primary mb-2">Puntos de Lealtad</h3>
          <p className="text-4xl font-extrabold text-primary-dim">1,250</p>
          <p className="text-sm mt-2 text-zinc-600">Equivalente a $12.50 de descuento</p>
        </div>
        <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold mb-6">Próximas Reservas</h2>
          <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
            <div>
              <p className="font-bold">Aether Grooming Lab</p>
              <p className="text-sm text-zinc-500">Corte Arquitectónico • Mañana, 10:00 AM</p>
            </div>
            <button className="text-primary font-bold text-sm">Ver Detalles</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MerchantDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Panel de Control (Comercio)</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <p className="text-sm text-zinc-500">Ingresos del Día</p>
          <p className="text-3xl font-bold mt-2">$450</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <p className="text-sm text-zinc-500">Citas Hoy</p>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <p className="text-sm text-zinc-500">Nuevos Clientes</p>
          <p className="text-3xl font-bold mt-2">3</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <p className="text-sm text-zinc-500">Calificación Promedio</p>
          <p className="text-3xl font-bold mt-2 flex items-center gap-1"><span className="material-symbols-outlined text-yellow-500 text-3xl">star</span> 4.9</p>
        </div>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-sm">
        <h2 className="text-xl font-bold mb-6">Agenda de Hoy</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-zinc-100 rounded-2xl">
            <div>
              <p className="font-bold">10:00 AM - Liam D.</p>
              <p className="text-sm text-zinc-500">Corte Arquitectónico • Atiende: Julian V.</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Confirmada</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmployeeDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Mi Agenda (Empleado)</h1>
      <div className="bg-white p-8 rounded-3xl shadow-sm mb-8">
        <h2 className="text-xl font-bold mb-6">Mis Citas de Hoy</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-zinc-100 rounded-2xl border-l-4 border-l-primary">
            <div>
              <p className="font-bold">10:00 AM - Liam D.</p>
              <p className="text-sm text-zinc-500">Corte Arquitectónico</p>
            </div>
            <p className="font-bold">$75</p>
          </div>
          <div className="flex items-center justify-between p-4 border border-zinc-100 rounded-2xl">
            <div>
              <p className="font-bold">11:30 AM - David M.</p>
              <p className="text-sm text-zinc-500">Afeitado Tradicional</p>
            </div>
            <p className="font-bold">$50</p>
          </div>
        </div>
      </div>
      <div className="bg-surface-container-lowest p-6 rounded-3xl text-center border border-zinc-200">
        <p className="text-zinc-500">Total Generado Hoy</p>
        <p className="text-3xl font-bold mt-2">$125</p>
      </div>
    </div>
  );
}
