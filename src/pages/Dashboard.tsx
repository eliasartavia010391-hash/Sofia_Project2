import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs, doc, getDoc, updateDoc } from 'firebase/firestore';

interface Booking {
  id: string;
  cliente_id: string;
  comercio_id: string;
  servicio_id: string;
  empleado_id: string;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  estado: string;
  precio: number;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  if (user.role === 'CLIENTE') return <CustomerDashboard userId={user.id} />;
  if (user.role === 'COMERCIO') return <MerchantDashboard userId={user.id} />;
  if (user.role === 'EMPLEADO') return <EmployeeDashboard userId={user.id} />;

  return null;
}

/* ==========================================
   DASHBOARD CLIENTE
   ========================================== */
function CustomerDashboard({ userId }: { userId: string }) {
  const [points, setPoints] = useState(0);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          setPoints(1250);
          setBookings([{
            id: 'res_1',
            cliente_id: userId,
            comercio_id: 'comercio_1',
            servicio_id: 'serv_1',
            empleado_id: 'empleado_1',
            fecha: 'Mañana',
            hora_inicio: '10:00 AM',
            hora_fin: '10:45 AM',
            estado: 'pendiente',
            precio: 75
          }]);
          setLoading(false);
          return;
        }

        // Load Points
        const pointsSnap = await getDoc(doc(db, 'puntos_cliente', userId));
        if (pointsSnap.exists()) {
          setPoints(pointsSnap.data().puntos_acumulados || 0);
        } else {
          setPoints(0);
        }

        // Load Bookings
        const bookingsQuery = query(collection(db, 'reservas'), where('cliente_id', '==', userId));
        const bookingsSnap = await getDocs(bookingsQuery);
        const list: Booking[] = [];
        bookingsSnap.forEach(d => {
          list.push({ id: d.id, ...d.data() } as Booking);
        });
        setBookings(list);
      } catch (err) {
        console.error('Error cargando cliente:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [userId]);

  if (loading) return <p className="text-center py-20">Cargando...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Mi Perfil de Cliente</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-primary/10 p-6 rounded-3xl border border-primary/20 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-primary mb-2">Puntos de Lealtad</h3>
            <p className="text-4xl font-extrabold text-primary-dim">{points}</p>
          </div>
          <p className="text-sm mt-4 text-zinc-600">Canjea tus puntos por descuentos en tu próximo servicio.</p>
        </div>
        <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold mb-6">Mis Reservas</h2>
          {bookings.length === 0 ? (
            <p className="text-zinc-500 text-sm">No tienes reservas realizadas aún.</p>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface-container-low rounded-2xl gap-4">
                  <div>
                    <p className="font-bold">Aether Grooming Lab</p>
                    <p className="text-sm text-zinc-500">Fecha: {booking.fecha} • {booking.hora_inicio} a {booking.hora_fin}</p>
                    <p className="text-sm font-semibold text-primary">Costo: ${booking.precio}</p>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold self-start sm:self-center capitalize ${
                    booking.estado === 'confirmada' ? 'bg-green-100 text-green-700' :
                    booking.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 'bg-zinc-100 text-zinc-700'
                  }`}>
                    {booking.estado}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   DASHBOARD COMERCIO
   ========================================== */
function MerchantDashboard({ userId }: { userId: string }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          setRevenue(450);
          setBookings([{
            id: 'res_1',
            cliente_id: 'cliente_user_id',
            comercio_id: 'comercio_1',
            servicio_id: 'serv_1',
            empleado_id: 'empleado_1',
            fecha: 'Hoy',
            hora_inicio: '10:00 AM',
            hora_fin: '10:45 AM',
            estado: 'pendiente',
            precio: 75
          }]);
          setLoading(false);
          return;
        }

        // Fetch all bookings for this merchant
        // For testing we fetch all, in prod we would filter by comercio_id
        const bookingsQuery = query(collection(db, 'reservas'), where('comercio_id', '==', 'comercio_1'));
        const bookingsSnap = await getDocs(bookingsQuery);
        const list: Booking[] = [];
        let totalRevenue = 0;
        bookingsSnap.forEach(d => {
          const item = { id: d.id, ...d.data() } as Booking;
          list.push(item);
          if (item.estado !== 'cancelada') {
            totalRevenue += item.precio;
          }
        });
        setBookings(list);
        setRevenue(totalRevenue);
      } catch (err) {
        console.error('Error cargando comercio:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [userId]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      if (db.app.options.apiKey && db.app.options.apiKey !== "API_KEY_AQUI") {
        await updateDoc(doc(db, 'reservas', id), { estado: newStatus });
        // Refresh bookings
        setBookings(prev => prev.map(b => b.id === id ? { ...b, estado: newStatus } : b));
      } else {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, estado: newStatus } : b));
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <p className="text-center py-20">Cargando...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline">Panel de Control (Comercio)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
          <p className="text-sm text-zinc-500">Ingresos Totales</p>
          <p className="text-3xl font-bold mt-2 text-primary">${revenue}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
          <p className="text-sm text-zinc-500">Citas Totales</p>
          <p className="text-3xl font-bold mt-2">{bookings.length}</p>
        </div>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
        <h2 className="text-xl font-bold mb-6 font-headline">Citas y Control de Agenda</h2>
        {bookings.length === 0 ? (
          <p className="text-zinc-500 text-sm">No hay citas registradas en la agenda.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 border border-zinc-100 rounded-2xl gap-4">
                <div>
                  <p className="font-bold text-lg">{booking.fecha} • {booking.hora_inicio} a {booking.hora_fin}</p>
                  <p className="text-sm text-zinc-500">Cliente ID: {booking.cliente_id} • Servicio: {booking.servicio_id}</p>
                  <p className="text-sm font-semibold mt-1">Costo: ${booking.precio}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize ${
                    booking.estado === 'confirmada' ? 'bg-green-100 text-green-700' :
                    booking.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 'bg-zinc-100 text-zinc-700'
                  }`}>
                    {booking.estado}
                  </span>
                  {booking.estado === 'pendiente' && (
                    <button 
                      onClick={() => handleUpdateStatus(booking.id, 'confirmada')}
                      className="px-4 py-2 bg-primary text-white rounded-full text-xs font-bold hover:bg-primary-dim transition-colors"
                    >
                      Confirmar
                    </button>
                  )}
                  {booking.estado !== 'cancelada' && (
                    <button 
                      onClick={() => handleUpdateStatus(booking.id, 'cancelada')}
                      className="px-4 py-2 border border-red-500 text-red-500 rounded-full text-xs font-bold hover:bg-red-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================
   DASHBOARD EMPLEADO
   ========================================== */
function EmployeeDashboard({ userId }: { userId: string }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          setRevenue(125);
          setBookings([
            {
              id: 'res_1',
              cliente_id: 'cliente_user_id',
              comercio_id: 'comercio_1',
              servicio_id: 'serv_1',
              empleado_id: 'empleado_1',
              fecha: 'Hoy',
              hora_inicio: '10:00 AM',
              hora_fin: '10:45 AM',
              estado: 'confirmada',
              precio: 75
            }
          ]);
          setLoading(false);
          return;
        }

        // Fetch bookings for this specific employee
        const bookingsQuery = query(collection(db, 'reservas'), where('empleado_id', '==', 'empleado_1'));
        const bookingsSnap = await getDocs(bookingsQuery);
        const list: Booking[] = [];
        let totalRevenue = 0;
        bookingsSnap.forEach(d => {
          const item = { id: d.id, ...d.data() } as Booking;
          list.push(item);
          if (item.estado === 'confirmada' || item.estado === 'completada') {
            totalRevenue += item.precio;
          }
        });
        setBookings(list);
        setRevenue(totalRevenue);
      } catch (err) {
        console.error('Error cargando empleado:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [userId]);

  if (loading) return <p className="text-center py-20">Cargando...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Mi Agenda (Empleado)</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 md:col-span-2">
          <h2 className="text-xl font-bold mb-6">Mis Citas Asignadas</h2>
          {bookings.length === 0 ? (
            <p className="text-zinc-500 text-sm">No tienes citas asignadas para hoy.</p>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="flex justify-between items-center p-4 border border-zinc-100 rounded-2xl">
                  <div>
                    <p className="font-bold">{booking.fecha} • {booking.hora_inicio} a {booking.hora_fin}</p>
                    <p className="text-sm text-zinc-500">Estado: {booking.estado}</p>
                  </div>
                  <p className="font-bold text-lg text-primary">${booking.precio}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-surface-container-low p-8 rounded-3xl border border-zinc-200 text-center flex flex-col justify-center">
          <p className="text-zinc-500 text-sm">Mis Ingresos Generados</p>
          <p className="text-4xl font-extrabold text-primary-dim mt-2">${revenue}</p>
          <p className="text-xs text-zinc-400 mt-2">Suma calculada para citas confirmadas y completadas.</p>
        </div>
      </div>
    </div>
  );
}
