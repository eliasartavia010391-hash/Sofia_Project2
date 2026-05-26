import { Link } from 'react-router-dom';

export default function Home() {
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
              Una selección curada de profesionales de servicios de clase mundial, desde artesanía hasta consultoría estratégica.
            </p>
            {/* Search Bar */}
            <div className="bg-surface-container-lowest p-2 rounded-[2rem] shadow-sm flex flex-col sm:flex-row gap-2 items-center">
              <div className="flex items-center gap-3 px-4 py-2 w-full">
                <span className="material-symbols-outlined text-outline">search</span>
                <input className="bg-transparent border-none focus:ring-0 w-full placeholder:text-outline-variant font-medium outline-none" placeholder="Buscar servicio o profesional..." type="text"/>
              </div>
              <div className="h-8 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
              <div className="flex items-center gap-3 px-4 py-2 w-full">
                <span className="material-symbols-outlined text-outline">category</span>
                <select className="bg-transparent border-none focus:ring-0 w-full font-medium text-on-surface-variant appearance-none outline-none">
                  <option>Categoría</option>
                  <option>Belleza y Cuidado</option>
                  <option>Diseño</option>
                  <option>Bienestar</option>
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
              <div className="bg-primary px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">Profesional Destacado</div>
              <h2 className="text-3xl font-bold mb-2">Elena Vough: Arquitectura</h2>
              <p className="text-white/80 text-sm">Ganadora del Premio Pritzker 2024 en diseño residencial sustentable.</p>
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
              <h2 className="text-4xl font-bold">Servicios Populares</h2>
            </div>
            <a className="flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all" href="#">
              Ver Todos <span className="material-symbols-outlined">trending_flat</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <Link to="/comercio/1" className="md:col-span-8 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden p-8 flex flex-col md:flex-row gap-8 items-center border border-transparent hover:border-primary/10 transition-colors shadow-sm">
              <div className="w-full md:w-1/2 aspect-square rounded-3xl overflow-hidden">
                <img className="w-full h-full object-cover" alt="Service 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs4_8sM3eQLQHRZFODrvnBgtagz0MsyxOobVa-05QbYAdd4z-Y_D5Bv0_V2kBIvPbZEQj1dLcRNRoorwbfGkSiTM0inzk48mrk2WAzDtwS_18NzE1gn4SsxMrO9TlxhqB941zzJfMMcFRqkp-b7opMX5TBkz5vfg52A4pMxSl_k7HQYq-G-6R0zNcoFCC9OpZET4XtircqLqwgEydqENGzc4n21BfJPdrZXrjz5GNGYQXxH0FS0hxInzFTpfObNan1BiveXSdH"/>
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="font-bold text-sm tracking-tight">4.9 (2.1k reseñas)</span>
                  <span className="text-sm text-zinc-400">• A 2.5 km</span>
                </div>
                <h3 className="text-3xl font-bold leading-tight">Aether Grooming Lab</h3>
                <p className="text-secondary leading-relaxed">Laboratorio de estilo y cuidado personal masculino con toques clásicos y modernos.</p>
                <div className="flex gap-2">
                  <span className="px-4 py-1.5 rounded-full bg-surface-container-high text-xs font-semibold">Barbería</span>
                  <span className="px-4 py-1.5 rounded-full bg-surface-container-high text-xs font-semibold">Premium</span>
                </div>
                <div className="pt-4 flex items-center justify-between">
                  <span className="font-bold text-lg">Desde $50</span>
                  <span className="text-on-primary-fixed bg-primary-fixed px-6 py-3 rounded-full font-bold">Ver Perfil</span>
                </div>
              </div>
            </Link>
            <div className="md:col-span-4 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden p-6 space-y-6 flex flex-col border border-transparent hover:border-primary/10 transition-colors shadow-sm">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img className="w-full h-full object-cover" alt="Service 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFUiTdO6QnguHt6dsR4cEgUuL515FhMUANnWRlKR_7jMEQWMQG20W0IT1oumaES7E8jvEi837tlblinhEiYjXDD9_01PmVZRNARE1YTBWLlxYreyktjrfrfbq3D1EM4uZWRL6SigNL9Ss8oY7VBdTiJ7NutLQU__w39_wheMzeXj2sYnw-_XMHI1FLgFQXsyFR23xoBWS8Sot0YuCKOD5k0cjRiwzOvUxrWpe1p5m-ZH0WH0rNjlxx6GvuFBUYVMWYatUftGyp"/>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Estrategia de Marca</h3>
                <p className="text-sm text-secondary">Sistemas de identidad para startups.</p>
              </div>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-xl font-bold">$120/hr</span>
                <span className="material-symbols-outlined text-primary">arrow_circle_right</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
