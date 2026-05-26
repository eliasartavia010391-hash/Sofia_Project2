import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

interface Commerce {
  id: string;
  nombre_comercio: string;
  descripcion: string;
  direccion: string;
  categoria: string;
  distancia?: string;
  rating?: string;
  precio_desde?: number;
  imagen?: string;
}

export default function Home() {
  const [comercios, setComercios] = useState<Commerce[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriaFiltro, setCategoriaFiltro] = useState('Categoría');

  useEffect(() => {
    async function loadComercios() {
      try {
        if (!db.app.options.apiKey || db.app.options.apiKey === "API_KEY_AQUI") {
          // Fallback mock data
          setComercios([
            {
              id: 'comercio_1',
              nombre_comercio: 'Aether Grooming Lab',
              descripcion: 'Laboratorio de estilo y cuidado personal masculino con toques clásicos y modernos.',
              direccion: '88 Wythe Ave, Brooklyn, NY 11249',
              categoria: 'Belleza y Cuidado',
              distancia: '2.5 km',
              rating: '4.9',
              precio_desde: 50,
              imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs4_8sM3eQLQHRZFODrvnBgtagz0MsyxOobVa-05QbYAdd4z-Y_D5Bv0_V2kBIvPbZEQj1dLcRNRoorwbfGkSiTM0inzk48mrk2WAzDtwS_18NzE1gn4SsxMrO9TlxhqB941zzJfMMcFRqkp-b7opMX5TBkz5vfg52A4pMxSl_k7HQYq-G-6R0zNcoFCC9OpZET4XtircqLqwgEydqENGzc4n21BfJPdrZXrjz5GNGYQXxH0FS0hxInzFTpfObNan1BiveXSdH'
            }
          ]);
          setLoading(false);
          return;
        }

        const querySnapshot = await getDocs(collection(db, 'comercios'));
        const list: Commerce[] = [];
        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          list.push({
            id: docSnap.id,
            nombre_comercio: data.nombre_comercio || 'Comercio sin nombre',
            descripcion: data.descripcion || '',
            direccion: data.direccion || '',
            categoria: data.categoria || 'Otros',
            distancia: '1.2 km', // Mocked distance
            rating: '4.8', // Mocked rating
            precio_desde: 45, // Mocked base price
            imagen: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs4_8sM3eQLQHRZFODrvnBgtagz0MsyxOobVa-05QbYAdd4z-Y_D5Bv0_V2kBIvPbZEQj1dLcRNRoorwbfGkSiTM0inzk48mrk2WAzDtwS_18NzE1gn4SsxMrO9TlxhqB941zzJfMMcFRqkp-b7opMX5TBkz5vfg52A4pMxSl_k7HQYq-G-6R0zNcoFCC9OpZET4XtircqLqwgEydqENGzc4n21BfJPdrZXrjz5GNGYQXxH0FS0hxInzFTpfObNan1BiveXSdH'
          });
        });
        setComercios(list);
      } catch (err) {
        console.error('Error cargando comercios:', err);
      } finally {
        setLoading(false);
      }
    }
    loadComercios();
  }, []);

  const filteredComercios = comercios.filter(c => {
    if (categoriaFiltro === 'Categoría') return true;
    return c.categoria === categoriaFiltro;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="px-6 mb-16 max-w-screen-2xl mx-auto pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-8">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-on-surface">
              Eleva tu <span className="text-primary">estándar</span> de vida.
            </h1>
            <p className="text-lg text-secondary leading-relaxed max-w-md">
              Una selección curada de profesionales de servicios de clase mundial, desde artesanía hasta cuidado personal premium.
            </p>
            {/* Search Bar */}
            <div className="bg-surface-container-lowest p-2 rounded-[2rem] shadow-sm flex flex-col sm:flex-row gap-2 items-center">
              <div className="flex items-center gap-3 px-4 py-2 w-full">
                <span className="material-symbols-outlined text-outline">search</span>
                <input className="bg-transparent border-none focus:ring-0 w-full placeholder:text-outline-variant font-medium outline-none text-sm" placeholder="Buscar servicio o profesional..." type="text"/>
              </div>
              <div className="h-8 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
              <div className="flex items-center gap-3 px-4 py-2 w-full">
                <span className="material-symbols-outlined text-outline">category</span>
                <select 
                  value={categoriaFiltro}
                  onChange={(e) => setCategoriaFiltro(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 w-full font-medium text-on-surface-variant appearance-none outline-none text-sm"
                >
                  <option value="Categoría">Todas las categorías</option>
                  <option value="Belleza y Cuidado">Belleza y Cuidado</option>
                  <option value="Diseño">Diseño</option>
                  <option value="Bienestar">Bienestar</option>
                </select>
              </div>
              <button className="bg-primary text-on-primary p-4 rounded-full flex items-center justify-center aspect-square w-full sm:w-auto hover:bg-primary-dim transition-colors">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 relative h-[500px] rounded-[3rem] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img className="absolute inset-0 w-full h-full object-cover" alt="Hero" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_LURl9d5DWFlPGjoZij0ZsB0aLG_wJ6_9xpKz1EFxjPxQ-hEIOtnZwATxfYslyzk8jzWV0Aadwwqe5iA70EWgELRWbne9ArsNVcwzhG2Y62u9X7atlbqbskVGIG4vt79XaAYEypNHnqvMrQEx9RhCLeGrW-gDmOSYdsXs3sb2mwn7aHIKQUmcTv7LQcv401hFwFGRLgthokEvin4qhOVVYNg-D1Y-81qpFm_9ZBWq5SFv5aRKrilE6ksvAxoCc99cQgp0GXbC"/>
            <div className="absolute bottom-10 left-10 z-20 text-white max-w-sm">
              <div className="bg-primary px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Featured Professional</div>
              <h2 className="text-3xl font-bold mb-2">Elena Vough: Arquitectura</h2>
              <p className="text-white/80 text-sm">Ganadora del premio Pritzker 2024 para diseño sustentable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="px-6 py-20 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">Éxitos Curados</span>
              <h2 className="text-4xl font-bold">Comercios Disponibles</h2>
            </div>
          </div>
          
          {loading ? (
            <p className="text-center py-12">Cargando comercios...</p>
          ) : filteredComercios.length === 0 ? (
            <p className="text-center py-12 text-zinc-500">No se encontraron comercios en esta categoría.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {filteredComercios.map((comercio) => (
                <Link 
                  key={comercio.id}
                  to={`/comercio/${comercio.id}`} 
                  className="md:col-span-6 lg:col-span-8 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden p-6 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-8 items-center border border-transparent hover:border-primary/10 transition-colors shadow-sm"
                >
                  <div className="w-full md:w-1/2 aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden">
                    <img className="w-full h-full object-cover" alt={comercio.nombre_comercio} src={comercio.imagen}/>
                  </div>
                  <div className="w-full md:w-1/2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-primary">
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="font-bold text-sm tracking-tight">{comercio.rating}</span>
                      <span className="text-sm text-zinc-400">• A {comercio.distancia}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold leading-tight">{comercio.nombre_comercio}</h3>
                    <p className="text-secondary leading-relaxed text-sm">{comercio.descripcion}</p>
                    <div className="flex gap-2">
                      <span className="px-4 py-1.5 rounded-full bg-surface-container-high text-xs font-semibold">{comercio.categoria}</span>
                    </div>
                    <div className="pt-4 flex items-center justify-between">
                      <span className="font-bold text-lg">Desde ${comercio.precio_desde}</span>
                      <span className="text-on-primary-fixed bg-primary-fixed px-6 py-3 rounded-full font-bold text-sm">Ver Perfil</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
