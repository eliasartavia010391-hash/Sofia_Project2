import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';

interface Commerce {
  id: string;
  nombre_comercio: string;
  descripcion: string;
  direccion: string;
  categoria: string;
  amenidades: string[];
}

interface Service {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion_minutos: number;
}

interface Employee {
  id: string;
  nombre: string;
  puesto: string;
}

const AMENITY_LABELS: Record<string, { label: string; icon: string }> = {
  wifi: { label: 'Wi-Fi Rápido', icon: 'wifi' },
  parking: { label: 'Parqueo', icon: 'local_parking' },
  ac: { label: 'Aire Acondicionado', icon: 'ac_unit' },
  coffee: { label: 'Café', icon: 'local_cafe' }
};

export default function MerchantProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [comercio, setComercio] = useState<Commerce | null>(null);
  const [servicios, setServicios] = useState<Service[]>([]);
  const [empleados, setEmpleados] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileData() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          // Fallback mock values
          setComercio({
            id: 'comercio_1',
            nombre_comercio: 'Aether Grooming Lab',
            descripcion: 'Laboratorio de estilo y cuidado personal masculino con toques clásicos y modernos.',
            direccion: '88 Wythe Ave, Brooklyn, NY 11249',
            categoria: 'Belleza y Cuidado',
            amenidades: ['wifi', 'parking', 'ac', 'coffee']
          });
          setServicios([
            { id: 'serv_1', nombre: 'Corte Arquitectónico', descripcion: 'Corte a tijera de precisión adaptado a su estructura facial. Incluye lavado y toalla caliente.', precio: 75, duracion_minutos: 45 },
            { id: 'serv_2', nombre: 'Afeitado Tradicional con Navaja', descripcion: 'Tratamiento con toalla caliente de múltiples pasos y aceites esenciales premium.', precio: 50, duracion_minutos: 30 }
          ]);
          setEmpleados([
            { id: 'empleado_1', nombre: 'Julian Vance', puesto: 'Especialista en Cortes Clásicos' }
          ]);
          setLoading(false);
          return;
        }

        if (!id) return;

        // Fetch Commerce Doc
        const commerceSnap = await getDoc(doc(db, 'comercios', id));
        if (commerceSnap.exists()) {
          const data = commerceSnap.data();
          setComercio({
            id: commerceSnap.id,
            nombre_comercio: data.nombre_comercio || '',
            descripcion: data.descripcion || '',
            direccion: data.direccion || '',
            categoria: data.categoria || '',
            amenidades: data.amenidades || []
          });
        }

        // Fetch Services
        const servicesQuery = query(collection(db, 'servicios'), where('comercio_id', '==', id));
        const servicesSnap = await getDocs(servicesQuery);
        const servicesList: Service[] = [];
        servicesSnap.forEach((d) => {
          const data = d.data();
          servicesList.push({
            id: d.id,
            nombre: data.nombre || '',
            descripcion: data.descripcion || '',
            precio: data.precio || 0,
            duracion_minutos: data.duracion_minutos || 0
          });
        });
        setServicios(servicesList);

        // Fetch Employees
        const employeesQuery = query(collection(db, 'empleados'), where('comercio_id', '==', id));
        const employeesSnap = await getDocs(employeesQuery);
        const employeesList: Employee[] = [];
        employeesSnap.forEach((d) => {
          const data = d.data();
          employeesList.push({
            id: d.id,
            nombre: data.nombre || '',
            puesto: data.puesto || ''
          });
        });
        setEmpleados(employeesList);

      } catch (err) {
        console.error('Error cargando perfil:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProfileData();
  }, [id]);

  const handleBook = (serviceId: string) => {
    if (!user) {
      navigate('/login');
    } else {
      navigate(`/reservar/${serviceId}`);
    }
  };

  if (loading) {
    return <p className="text-center py-20">Cargando perfil...</p>;
  }

  if (!comercio) {
    return <p className="text-center py-20">Comercio no encontrado.</p>;
  }

  return (
    <div className="pt-8 pb-32">
      {/* Hero Gallery Section */}
      <section className="px-6 max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[350px] md:h-[450px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-3xl">
            <img className="w-full h-full object-cover" alt="Interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs4_8sM3eQLQHRZFODrvnBgtagz0MsyxOobVa-05QbYAdd4z-Y_D5Bv0_V2kBIvPbZEQj1dLcRNRoorwbfGkSiTM0inzk48mrk2WAzDtwS_18NzE1gn4SsxMrO9TlxhqB941zzJfMMcFRqkp-b7opMX5TBkz5vfg52A4pMxSl_k7HQYq-G-6R0zNcoFCC9OpZET4XtircqLqwgEydqENGzc4n21BfJPdrZXrjz5GNGYQXxH0FS0hxInzFTpfObNan1BiveXSdH"/>
          </div>
          <div className="hidden md:grid md:col-span-4 grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-3xl">
              <img className="w-full h-full object-cover" alt="Products" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByMwGkDY8-zfKmbd5H6jzqB-zMoIdw8_H40jorTWk950Wo_SY743LYxSx1DhAqge7UbDUJyAG8lkk67u58Q4tMgwuBR6Zk_htltj8oxN270TJfwFzWLGkiYrhc_kDku0rNZFH-KU3Wp56p-3InMwciurhiFhLCEa3dyyjaSfoqTxbJlh8rSFqyztrXzEjkNNCWzpGAu4yZndN0RxUMuXkcHwJRJCiKbt7ccz1X1UObRTXdEpqQDjfidmoS_Pqxh6XkblQmFEUp"/>
            </div>
            <div className="relative overflow-hidden rounded-3xl">
              <img className="w-full h-full object-cover" alt="Reception" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhkGDXqt1cPPfpBHBBdaTiRi6Dynp1ruZiYNgMKWOLisNwC72aKKrG9AnqI--iqzpNlI9Fi2NWzUhqCTmWvxApkbOM2ZXrbcDTBP-Z_nyEuG7xvZ3S8QS61t-2i3cKzhTHwTNVU4FMuCreMVUaj2tv4llWRCC6AEBIKPYSwMHW3jDpqCaPvVrKGZU9-EvEbXd4Z4trqDV89Jd8Q9luTGFi6vgY9oBH6fjyC2dz2QezvTNn8sE703f17zFKlhP5HxSRuJFBpeCo"/>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Header */}
      <section className="px-6 max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col md:flex-row gap-6 md:items-center">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden relative z-10 bg-white">
              <img className="w-full h-full object-cover" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoyzbEOmvS823gKGi4GZoQfnPX41MmCfATJtFXz51UEg6P19e2EIyHjwV9VWLlu1Q4zpm7ZEjIDeIsUud6DnFuW9Z8mlgeECblHbBrna-fpfs7kZs0AwIBMuRdryKkSw67qlZIlj0i_RDygAjWCdP22Z33IKMZw9YzbqCExQgSlOI-0nmJJewKiMW252vAHbb-Mx5wHipMnxQyryKQShK1Yd40Alf8DJZUKLQIF8pm6H3hTqppYRXl6uoItK_VEzjgdRaOTdu1"/>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-on-surface mb-2">{comercio.nombre_comercio}</h1>
              <div className="flex items-center gap-4 text-zinc-600">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-yellow-500">star</span>
                  <span className="font-bold text-on-surface">4.9</span>
                  <span className="text-sm">(124 Reseñas)</span>
                </div>
                <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                <span className="text-sm font-medium">{comercio.direccion}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-low text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">share</span> Compartir
            </button>
            <button onClick={() => handleBook(servicios[0]?.id || '')} className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-semibold hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">calendar_today</span> Agendar Cita
            </button>
          </div>
        </div>
      </section>

      <div className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Left Side: Services & Staff */}
        <div className="md:col-span-2 space-y-16">
          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-8">Servicios Ofrecidos</h2>
            {servicios.length === 0 ? (
              <p className="text-zinc-500">No hay servicios registrados para este comercio.</p>
            ) : (
              <div className="space-y-4">
                {servicios.map((servicio) => (
                  <div key={servicio.id} className="group bg-surface-container-lowest p-6 rounded-3xl flex items-center justify-between transition-all hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-on-surface mb-1">{servicio.nombre}</h3>
                      <p className="text-zinc-500 text-sm max-w-md">{servicio.descripcion}</p>
                      <span className="inline-block mt-3 text-sm font-semibold text-primary">{servicio.duracion_minutos} mins</span>
                    </div>
                    <div className="text-right flex flex-col items-end gap-3">
                      <span className="text-xl font-bold text-on-surface">${servicio.precio}</span>
                      <button 
                        onClick={() => handleBook(servicio.id)} 
                        className="px-5 py-2 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all text-sm"
                      >
                        Seleccionar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-8">Personal Disponible</h2>
            {empleados.length === 0 ? (
              <p className="text-zinc-500">No hay personal disponible registrado.</p>
            ) : (
              <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                {empleados.map((empleado) => (
                  <div key={empleado.id} className="flex-shrink-0 w-48 group">
                    <div className="h-64 rounded-3xl overflow-hidden mb-4 relative">
                      <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={empleado.nombre} src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBKOgzRlc_riy0S6hG6cSyDgUSLaSbs26deEq40uo3ZbEAUNHXbilN42zOWxW4UiE4Njq66P6a7zboc_IIF3HeTwW889SurlcJdy4Y2SixJzyqjg7yghbrAh0zkNLKxL2QinYuLlcF3g74Hm8mBk6LBWntADF220Z2pp4ZqbSlKTkv2owqMDb7HMi7jUJzyBSo7qYDq9hcl19z0_IQrOb2xjH-Fh_DHD5WgF5MqM4-a3G4mJwzU2czZQkgrsVPpoCCOy0OJIBV"/>
                    </div>
                    <h4 className="font-bold text-lg">{empleado.nombre}</h4>
                    <p className="text-sm text-zinc-500">{empleado.puesto}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Side: Map & Amenities */}
        <div className="space-y-8">
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-6">Ubicación y Horarios</h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-zinc-400">location_on</span>
                <p className="text-zinc-600">{comercio.direccion}</p>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-zinc-400">schedule</span>
                <div className="text-zinc-600">
                  <p className="font-semibold text-on-surface">Abierto Ahora</p>
                  <p>Mar - Sáb: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-6">Amenidades</h3>
            {comercio.amenidades.length === 0 ? (
              <p className="text-zinc-500 text-sm">Sin amenidades registradas.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {comercio.amenidades.map((am) => {
                  const details = AMENITY_LABELS[am] || { label: am, icon: 'check_circle' };
                  return (
                    <div key={am} className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low text-zinc-600">
                      <span className="material-symbols-outlined text-primary">{details.icon}</span>
                      <span className="text-xs font-medium">{details.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
