import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { calculateAvailabilitySlots } from '../utils/bookingUtils';

interface Service {
  id: string;
  comercio_id: string;
  nombre: string;
  precio: number;
  duracion_minutos: number;
  empleados_asignados: string[];
}

interface Employee {
  id: string;
  nombre: string;
}

export default function BookingFlow() {
  const { servicioId } = useParams<{ servicioId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [service, setService] = useState<Service | null>(null);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    async function loadServiceAndEmployee() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          // Fallback mock details
          setService({
            id: 'serv_1',
            comercio_id: 'comercio_1',
            nombre: 'Corte Arquitectónico',
            precio: 75,
            duracion_minutos: 45,
            empleados_asignados: ['empleado_1']
          });
          setEmployee({ id: 'empleado_1', nombre: 'Julian Vance' });
          setAvailableSlots(['10:00 AM', '10:45 AM', '11:30 AM', '1:00 PM', '1:45 PM']);
          setLoading(false);
          return;
        }

        if (!servicioId) return;

        // Load Service
        const serviceSnap = await getDoc(doc(db, 'servicios', servicioId));
        if (serviceSnap.exists()) {
          const sData = serviceSnap.data();
          const sObj = {
            id: serviceSnap.id,
            comercio_id: sData.comercio_id || '',
            nombre: sData.nombre || '',
            precio: sData.precio || 0,
            duracion_minutos: sData.duracion_minutos || 30,
            empleados_asignados: sData.empleados_asignados || []
          };
          setService(sObj);

          // Load First Employee
          if (sObj.empleados_asignados.length > 0) {
            const empSnap = await getDoc(doc(db, 'empleados', sObj.empleados_asignados[0]));
            if (empSnap.exists()) {
              const eData = empSnap.data();
              setEmployee({
                id: empSnap.id,
                nombre: eData.nombre || ''
              });
            }
          }
        }
      } catch (err) {
        console.error('Error cargando servicio:', err);
      } finally {
        setLoading(false);
      }
    }
    loadServiceAndEmployee();
  }, [servicioId, user, navigate]);

  // Recalculate slots when date changes
  useEffect(() => {
    async function fetchAvailability() {
      if (!service || !employee || !selectedDate) return;
      if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") return;

      const dateObj = new Date(selectedDate);
      const dayOfWeek = dateObj.getDay(); // 0 is Sunday, etc.

      // 1. Get Merchant Schedule
      const mSchedSnap = await getDoc(doc(db, 'horarios_comercio', `${service.comercio_id}_${dayOfWeek}`));
      const mSched = mSchedSnap.exists() ? mSchedSnap.data() : null;

      // 2. Get Employee Schedule
      const eSchedSnap = await getDoc(doc(db, 'horarios_empleado', `${employee.id}_${dayOfWeek}`));
      const eSched = eSchedSnap.exists() ? eSchedSnap.data() : null;

      // 3. Get Active Bookings for that day/employee
      const bookingsQuery = query(
        collection(db, 'reservas'),
        where('empleado_id', '==', employee.id),
        where('fecha', '==', selectedDate)
      );
      const bookingsSnap = await getDocs(bookingsQuery);
      const existingBookings: any[] = [];
      bookingsSnap.forEach(d => {
        existingBookings.push(d.data());
      });

      // Calculate availability
      const slots = calculateAvailabilitySlots(
        service.duracion_minutos,
        mSched as any,
        eSched as any,
        existingBookings
      );
      setAvailableSlots(slots);
    }
    fetchAvailability();
  }, [selectedDate, service, employee]);

  const handleConfirmBooking = async () => {
    if (!service || !employee || !selectedDate || !selectedSlot) {
      alert('Por favor complete todos los datos.');
      return;
    }

    try {
      if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
        setBookingSuccess(true);
        return;
      }

      // Calculate end time
      const [hours, minutes] = selectedSlot.split(':').map(Number);
      const totalStartMinutes = hours * 60 + minutes;
      const totalEndMinutes = totalStartMinutes + service.duracion_minutos;
      
      const endHours = Math.floor(totalEndMinutes / 60);
      const endMinutes = totalEndMinutes % 60;
      const endSlot = `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;

      // Create booking document
      await addDoc(collection(db, 'reservas'), {
        cliente_id: user?.id,
        comercio_id: service.comercio_id,
        servicio_id: service.id,
        empleado_id: employee.id,
        fecha: selectedDate,
        hora_inicio: selectedSlot,
        hora_fin: endSlot,
        estado: 'pendiente',
        precio: service.precio,
        created_at: new Date()
      });

      setBookingSuccess(true);
    } catch (error) {
      console.error('Error al guardar reserva:', error);
      alert('Hubo un error al confirmar la reserva.');
    }
  };

  if (loading) return <p className="text-center py-20">Cargando datos...</p>;
  if (!service) return <p className="text-center py-20">Servicio no disponible.</p>;

  if (bookingSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-6">
        <span className="material-symbols-outlined text-primary text-8xl">check_circle</span>
        <h1 className="text-4xl font-extrabold">¡Reserva Exitosa!</h1>
        <p className="text-zinc-500 max-w-md mx-auto">
          Tu reserva para {service.nombre} el {selectedDate} a las {selectedSlot} ha sido agendada.
        </p>
        <button onClick={() => navigate('/dashboard')} className="bg-primary text-white px-8 py-3 rounded-full font-bold">
          Ir al Panel de Control
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Agendar Cita</h1>
      
      <div className="bg-white p-8 rounded-[2rem] shadow-sm space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-4 font-headline">Resumen del Servicio</h2>
          <div className="flex justify-between items-center p-4 border border-zinc-200 rounded-2xl">
            <div>
              <p className="font-bold">{service.nombre}</p>
              <p className="text-sm text-zinc-500">{service.duracion_minutos} mins • {employee?.nombre || 'Cualquier profesional'}</p>
            </div>
            <p className="font-bold text-lg">${service.precio}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4 font-headline">Seleccionar Fecha</h2>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full p-4 border border-zinc-200 rounded-2xl outline-none"
          />
        </div>

        {selectedDate && (
          <div>
            <h2 className="text-xl font-bold mb-4 font-headline">Espacios Disponibles</h2>
            {availableSlots.length === 0 ? (
              <p className="text-zinc-500 text-sm">No hay horarios disponibles para la fecha seleccionada.</p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {availableSlots.map((time) => (
                  <button 
                    key={time} 
                    onClick={() => setSelectedSlot(time)}
                    className={`p-3 border rounded-xl font-medium transition-colors ${selectedSlot === time ? 'border-primary bg-primary text-white' : 'border-zinc-200 hover:border-primary hover:bg-primary/5'}`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <button 
          onClick={handleConfirmBooking}
          disabled={!selectedSlot}
          className="w-full bg-primary text-white font-bold py-4 rounded-full hover:bg-primary-dim transition-colors mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Confirmar Reserva
        </button>
      </div>
    </div>
  );
}
