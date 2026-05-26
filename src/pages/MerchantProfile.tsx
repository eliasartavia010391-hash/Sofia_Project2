import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MerchantProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBook = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/reservar/1'); // Mock service ID
    }
  };

  return (
    <div className="pt-8 pb-32">
      {/* Profile Header */}
      <section className="px-6 max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col md:flex-row gap-6 md:items-center">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden relative z-10 bg-white">
              <img className="w-full h-full object-cover" alt="Logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoyzbEOmvS823gKGi4GZoQfnPX41MmCfATJtFXz51UEg6P19e2EIyHjwV9VWLlu1Q4zpm7ZEjIDeIsUud6DnFuW9Z8mlgeECblHbBrna-fpfs7kZs0AwIBMuRdryKkSw67qlZIlj0i_RDygAjWCdP22Z33IKMZw9YzbqCExQgSlOI-0nmJJewKiMW252vAHbb-Mx5wHipMnxQyryKQShK1Yd40Alf8DJZUKLQIF8pm6H3hTqppYRXl6uoItK_VEzjgdRaOTdu1"/>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-on-surface mb-2">Aether Grooming Lab</h1>
              <div className="flex items-center gap-4 text-zinc-600">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-yellow-500">star</span>
                  <span className="font-bold text-on-surface">4.9</span>
                  <span className="text-sm">(124 Reseñas)</span>
                </div>
                <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                <span className="text-sm font-medium">Brooklyn, New York</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-low text-on-surface-variant font-semibold hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">share</span> Compartir
            </button>
            <button onClick={handleBook} className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-semibold hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">calendar_today</span> Agendar Cita
            </button>
          </div>
        </div>
      </section>

      <div className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-16">
          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-8">Servicios</h2>
            <div className="space-y-4">
              <div className="group bg-surface-container-lowest p-6 rounded-3xl flex items-center justify-between transition-all hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-on-surface mb-1">Corte Arquitectónico</h3>
                  <p className="text-zinc-500 text-sm max-w-md">Corte a tijera de precisión adaptado a su estructura facial. Incluye lavado y toalla caliente.</p>
                  <span className="inline-block mt-3 text-sm font-semibold text-primary">45 mins</span>
                </div>
                <div className="text-right flex flex-col items-end gap-3">
                  <span className="text-xl font-bold text-on-surface">$75</span>
                  <button onClick={handleBook} className="px-5 py-2 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all text-sm">Seleccionar</button>
                </div>
              </div>
              <div className="group bg-surface-container-lowest p-6 rounded-3xl flex items-center justify-between transition-all hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-on-surface mb-1">Afeitado Tradicional con Navaja</h3>
                  <p className="text-zinc-500 text-sm max-w-md">Tratamiento con toalla caliente de múltiples pasos y aceites esenciales premium.</p>
                  <span className="inline-block mt-3 text-sm font-semibold text-primary">30 mins</span>
                </div>
                <div className="text-right flex flex-col items-end gap-3">
                  <span className="text-xl font-bold text-on-surface">$50</span>
                  <button onClick={handleBook} className="px-5 py-2 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all text-sm">Seleccionar</button>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-8">Nuestro Personal</h2>
            <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
              <div className="flex-shrink-0 w-48 group">
                <div className="h-64 rounded-3xl overflow-hidden mb-4 relative">
                  <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Staff" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBKOgzRlc_riy0S6hG6cSyDgUSLaSbs26deEq40uo3ZbEAUNHXbilN42zOWxW4UiE4Njq66P6a7zboc_IIF3HeTwW889SurlcJdy4Y2SixJzyqjg7yghbrAh0zkNLKxL2QinYuLlcF3g74Hm8mBk6LBWntADF220Z2pp4ZqbSlKTkv2owqMDb7HMi7jUJzyBSo7qYDq9hcl19z0_IQrOb2xjH-Fh_DHD5WgF5MqM4-a3G4mJwzU2czZQkgrsVPpoCCOy0OJIBV"/>
                </div>
                <h4 className="font-bold text-lg">Julian Vance</h4>
                <p className="text-sm text-zinc-500">Especialista en Cortes Clásicos</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-6">Ubicación y Horarios</h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-zinc-400">location_on</span>
                <p className="text-zinc-600">88 Wythe Ave, Brooklyn, NY</p>
              </div>
              <div className="flex gap-3">
                <span className="material-symbols-outlined text-zinc-400">schedule</span>
                <div className="text-zinc-600">
                  <p className="font-semibold text-on-surface">Abierto Ahora</p>
                  <p>Mar - Sab: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm">
            <h3 className="text-xl font-bold mb-6">Amenidades</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low text-zinc-600">
                <span className="material-symbols-outlined text-primary">ac_unit</span>
                <span className="text-xs font-medium">Aire Acondicionado</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low text-zinc-600">
                <span className="material-symbols-outlined text-primary">local_parking</span>
                <span className="text-xs font-medium">Parqueo</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low text-zinc-600">
                <span className="material-symbols-outlined text-primary">wifi</span>
                <span className="text-xs font-medium">Wi-Fi Rápido</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low text-zinc-600">
                <span className="material-symbols-outlined text-primary">local_cafe</span>
                <span className="text-xs font-medium">Café</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
