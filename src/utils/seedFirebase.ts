import { db } from '../firebase';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';

const comercioImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBs4_8sM3eQLQHRZFODrvnBgtagz0MsyxOobVa-05QbYAdd4z-Y_D5Bv0_V2kBIvPbZEQj1dLcRNRoorwbfGkSiTM0inzk48mrk2WAzDtwS_18NzE1gn4SsxMrO9TlxhqB941zzJfMMcFRqkp-b7opMX5TBkz5vfg52A4pMxSl_k7HQYq-G-6R0zNcoFCC9OpZET4XtircqLqwgEydqENGzc4n21BfJPdrZXrjz5GNGYQXxH0FS0hxInzFTpfObNan1BiveXSdH',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBFUiTdO6QnguHt6dsR4cEgUuL515FhMUANnWRlKR_7jMEQWMQG20W0IT1oumaES7E8jvEi837tlblinhEiYjXDD9_01PmVZRNARE1YTBWLlxYreyktjrfrfbq3D1EM4uZWRL6SigNL9Ss8oY7VBdTiJ7NutLQU__w39_wheMzeXj2sYnw-_XMHI1FLgFQXsyFR23xoBWS8Sot0YuCKOD5k0cjRiwzOvUxrWpe1p5m-ZH0WH0rNjlxx6GvuFBUYVMWYatUftGyp',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBhkGDXqt1cPPfpBHBBdaTiRi6Dynp1ruZiYNgMKWOLisNwC72aKKrG9AnqI--iqzpNlI9Fi2NWzUhqCTmWvxApkbOM2ZXrbcDTBP-Z_nyEuG7xvZ3S8QS61t-2i3cKzhTHwTNVU4FMuCreMVUaj2tv4llWRCC6AEBIKPYSwMHW3jDpqCaPvVrKGZU9-EvEbXd4Z4trqDV89Jd8Q9luTGFi6vgY9oBH6fjyC2dz2QezvTNn8sE703f17zFKlhP5HxSRuJFBpeCo',
];

function randomImage() {
  return comercioImages[Math.floor(Math.random() * comercioImages.length)];
}

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function todayPlusDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export async function seedFirestore() {
  try {
    console.log('Iniciando carga de datos de prueba en Firestore...');

    // ==========================================
    // 1. PLANES DE SUSCRIPCION
    // ==========================================
    const planes = [
      { id: 'basico', nombre_plan: 'Básico', precio: 0, limites: { max_servicios: 5, max_empleados: 1 } },
      { id: 'profesional', nombre_plan: 'Profesional', precio: 49, limites: { max_servicios: 50, max_empleados: 5 } },
      { id: 'enterprise', nombre_plan: 'Enterprise', precio: 99, limites: { max_servicios: 999, max_empleados: 50 } },
    ];
    for (const p of planes) {
      await setDoc(doc(db, 'planes_suscripcion', p.id), p);
    }
    console.log('✅ planes_suscripcion - OK');

    // ==========================================
    // 2. AMENIDADES
    // ==========================================
    const amenidades = [
      { id: 'wifi', nombre: 'Wi-Fi Rápido' },
      { id: 'parking', nombre: 'Parqueo' },
      { id: 'ac', nombre: 'Aire Acondicionado' },
      { id: 'coffee', nombre: 'Café' },
      { id: 'tv', nombre: 'Televisión' },
      { id: 'music', nombre: 'Música Ambiental' },
      { id: 'kids', nombre: 'Área Infantil' },
      { id: 'acceso', nombre: 'Acceso para discapacitados' },
      { id: 'security', nombre: 'Cámaras de Seguridad' },
      { id: 'water', nombre: 'Agua Purificada' },
    ];
    for (const a of amenidades) {
      await setDoc(doc(db, 'amenidades', a.id), a);
    }
    console.log('✅ amenidades - OK');

    // ==========================================
    // 3. COMERCIOS (10)
    // ==========================================
    const comercioData = [
      { nombre: 'Aether Grooming Lab', desc: 'Laboratorio de estilo masculino premium.', dir: 'Av. Reforma 123, CDMX', cat: 'Belleza y Cuidado', lat: 19.4326, lng: -99.1332, amenidades: ['wifi', 'parking', 'ac', 'coffee'] },
      { nombre: 'Lumina Spa & Wellness', desc: 'Spa de lujo para bienestar total del cuerpo y mente.', dir: 'Calle 5 #45, Zona Rosa', cat: 'Bienestar', lat: 19.4284, lng: -99.1671, amenidades: ['wifi', 'ac', 'music', 'water'] },
      { nombre: 'PixelCraft Studio', desc: 'Estudio de diseño gráfico y branding moderno.', dir: 'Col. Condesa, CDMX', cat: 'Diseño', lat: 19.4118, lng: -99.1761, amenidades: ['wifi', 'coffee', 'tv'] },
      { nombre: 'FitZone Pro', desc: 'Entrenamiento personal y nutrición deportiva.', dir: 'Polanco, CDMX', cat: 'Fitness', lat: 19.4348, lng: -99.2014, amenidades: ['ac', 'music', 'water', 'acceso'] },
      { nombre: 'Serenity Nails Boutique', desc: 'Servicios de uñas artisticas y manicura de lujo.', dir: 'Santa Fe, CDMX', cat: 'Belleza y Cuidado', lat: 19.3587, lng: -99.2673, amenidades: ['wifi', 'coffee', 'music', 'ac'] },
      { nombre: 'MindSpace Psicología', desc: 'Consultas psicológicas y terapia cognitivo conductual.', dir: 'Roma Norte, CDMX', cat: 'Salud', lat: 19.4179, lng: -99.1625, amenidades: ['wifi', 'ac', 'water', 'acceso'] },
      { nombre: 'EcoClean Laundry', desc: 'Lavandería ecológica y servicio de plancha premium.', dir: 'Nápoles, CDMX', cat: 'Hogar', lat: 19.3992, lng: -99.1717, amenidades: ['parking', 'tv', 'water'] },
      { nombre: 'TechFix Lab', desc: 'Reparación profesional de equipos electrónicos.', dir: 'Centro, CDMX', cat: 'Tecnología', lat: 19.4326, lng: -99.1332, amenidades: ['wifi', 'coffee', 'security'] },
      { nombre: 'ArtisanBrew Coffee', desc: 'Café de especialidad y repostería artesanal.', dir: 'Coyoacán, CDMX', cat: 'Gastronomía', lat: 19.3467, lng: -99.1617, amenidades: ['wifi', 'music', 'kids', 'water'] },
      { nombre: 'Verde Garden Design', desc: 'Diseño de jardines y paisajismo urbano sustentable.', dir: 'Xochimilco, CDMX', cat: 'Diseño', lat: 19.2568, lng: -99.0994, amenidades: ['parking', 'water', 'acceso'] },
    ];

    const comercioIds: string[] = [];
    for (let i = 0; i < comercioData.length; i++) {
      const id = `comercio_${i + 1}`;
      comercioIds.push(id);
      await setDoc(doc(db, 'comercios', id), {
        id,
        user_id: 'comercio_user_id',
        nombre_comercio: comercioData[i].nombre,
        descripcion: comercioData[i].desc,
        direccion: comercioData[i].dir,
        geolocalizacion: { lat: comercioData[i].lat, lng: comercioData[i].lng },
        categoria: comercioData[i].cat,
        plan_suscripcion: i < 3 ? 'profesional' : 'basico',
        amenidades: comercioData[i].amenidades,
        imagen: randomImage(),
        rating: (4 + Math.random()).toFixed(1),
        precio_desde: randomBetween(30, 150),
        created_at: new Date(),
      });
    }
    console.log('✅ comercios (10) - OK');

    // ==========================================
    // 4. EMPLEADOS (10)
    // ==========================================
    const empleadoData = [
      { nombre: 'Julian Vance', puesto: 'Especialista en Cortes' },
      { nombre: 'Elena Rossi', puesto: 'Terapeuta Holística' },
      { nombre: 'Marcus Chen', puesto: 'Diseñador Senior' },
      { nombre: 'Sofia Martínez', puesto: 'Entrenadora Personal' },
      { nombre: 'Diego Ruiz', puesto: 'Técnico en Uñas' },
      { nombre: 'Ana González', puesto: 'Psicóloga Clínica' },
      { nombre: 'Luis Pérez', puesto: 'Técnico de Lavandería' },
      { nombre: 'Valeria Torres', puesto: 'Técnica en Electrónica' },
      { nombre: 'Roberto Flores', puesto: 'Barista Certificado' },
      { nombre: 'Camila Vega', puesto: 'Paisajista Urbana' },
    ];

    const empleadoIds: string[] = [];
    for (let i = 0; i < empleadoData.length; i++) {
      const id = `empleado_${i + 1}`;
      empleadoIds.push(id);
      await setDoc(doc(db, 'empleados', id), {
        id,
        comercio_id: comercioIds[i],
        user_id: `empleado_user_id_${i + 1}`,
        nombre: empleadoData[i].nombre,
        puesto: empleadoData[i].puesto,
        rol: i === 0 ? 'administrador' : 'asistente',
      });
    }
    console.log('✅ empleados (10) - OK');

    // ==========================================
    // 5. SERVICIOS (10 - 1 por comercio)
    // ==========================================
    const servicioData = [
      { nombre: 'Corte Arquitectónico', desc: 'Corte de precisión adaptado a su estructura facial.', precio: 75, duracion: 45 },
      { nombre: 'Masaje Sueco Completo', desc: 'Relajación muscular profunda con aceites esenciales.', precio: 120, duracion: 60 },
      { nombre: 'Branding Completo', desc: 'Diseño de identidad corporativa completa.', precio: 500, duracion: 120 },
      { nombre: 'Entrenamiento Funcional', desc: 'Sesión de ejercicio funcional personalizado.', precio: 80, duracion: 60 },
      { nombre: 'Manicura Artística', desc: 'Diseño de uñas con gel y nail art personalizado.', precio: 55, duracion: 90 },
      { nombre: 'Consulta Psicológica', desc: 'Sesión de terapia cognitivo conductual.', precio: 90, duracion: 50 },
      { nombre: 'Lavado y Planchado', desc: 'Servicio de ropa por kilo con entrega en 24h.', precio: 40, duracion: 30 },
      { nombre: 'Reparación de Pantalla', desc: 'Cambio de pantalla rota con garantía 90 días.', precio: 150, duracion: 60 },
      { nombre: 'Degustación de Café', desc: 'Experiencia guiada de café de especialidad.', precio: 35, duracion: 45 },
      { nombre: 'Diseño de Jardín', desc: 'Consultoría y diseño de jardín urbano sustentable.', precio: 250, duracion: 90 },
    ];

    const servicioIds: string[] = [];
    for (let i = 0; i < servicioData.length; i++) {
      const id = `servicio_${i + 1}`;
      servicioIds.push(id);
      await setDoc(doc(db, 'servicios', id), {
        id,
        comercio_id: comercioIds[i],
        nombre: servicioData[i].nombre,
        descripcion: servicioData[i].desc,
        precio: servicioData[i].precio,
        duracion_minutos: servicioData[i].duracion,
        empleados_asignados: [empleadoIds[i]],
      });
    }
    console.log('✅ servicios (10) - OK');

    // ==========================================
    // 6. HORARIOS COMERCIO (Lun-Sáb para cada comercio)
    // ==========================================
    for (const cId of comercioIds) {
      for (let dia = 1; dia <= 6; dia++) {
        await setDoc(doc(db, 'horarios_comercio', `${cId}_${dia}`), {
          comercio_id: cId,
          dia_semana: dia,
          hora_inicio: '09:00',
          hora_fin: '19:00',
        });
      }
    }
    console.log('✅ horarios_comercio - OK');

    // ==========================================
    // 7. HORARIOS EMPLEADO (Lun-Vie para cada empleado)
    // ==========================================
    for (const eId of empleadoIds) {
      for (let dia = 1; dia <= 5; dia++) {
        await setDoc(doc(db, 'horarios_empleado', `${eId}_${dia}`), {
          empleado_id: eId,
          dia_semana: dia,
          hora_inicio: '09:00',
          hora_fin: '17:00',
          hora_descanso_inicio: '13:00',
          hora_descanso_fin: '14:00',
        });
      }
    }
    console.log('✅ horarios_empleado - OK');

    // ==========================================
    // 8. RESERVAS (10)
    // ==========================================
    const estados = ['pendiente', 'confirmada', 'completada', 'cancelada'];
    const reservaIds: string[] = [];
    for (let i = 0; i < 10; i++) {
      const estado = estados[i % 4];
      const precio = servicioData[i].precio;
      const duracion = servicioData[i].duracion;
      const horaIni = `${9 + (i % 6)}:00`;
      const mins = (9 + (i % 6)) * 60 + duracion;
      const horaFin = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;

      const ref = await addDoc(collection(db, 'reservas'), {
        cliente_id: 'cliente_user_id',
        comercio_id: comercioIds[i],
        servicio_id: servicioIds[i],
        empleado_id: empleadoIds[i],
        fecha: todayPlusDays(i % 5),
        hora_inicio: horaIni,
        hora_fin: horaFin,
        estado,
        precio,
        created_at: new Date(),
      });
      reservaIds.push(ref.id);
    }
    console.log('✅ reservas (10) - OK');

    // ==========================================
    // 9. RESENAS (10)
    // ==========================================
    const comentarios = [
      'Excelente servicio, muy profesional.',
      'Me encantó la atención, volvería sin dudarlo.',
      'El ambiente es muy agradable y relajante.',
      'El personal es muy amable y capacitado.',
      'Superó mis expectativas, altamente recomendado.',
      'Muy buen precio por la calidad del servicio.',
      'El lugar es impecable y muy limpio.',
      'Servicio puntual y de alta calidad.',
      'Me trató de maravilla, sin duda el mejor.',
      'Lo recomiendo a todos mis conocidos.',
    ];
    for (let i = 0; i < 10; i++) {
      await addDoc(collection(db, 'resenas'), {
        reserva_id: reservaIds[i] || `reserva_mock_${i}`,
        comercio_id: comercioIds[i],
        calificacion: randomBetween(4, 5),
        comentario: comentarios[i],
        created_at: new Date(),
      });
    }
    console.log('✅ resenas (10) - OK');

    // ==========================================
    // 10. INGRESOS (10)
    // ==========================================
    for (let i = 0; i < 10; i++) {
      await addDoc(collection(db, 'ingresos'), {
        comercio_id: comercioIds[i],
        empleado_id: empleadoIds[i],
        reserva_id: reservaIds[i] || `reserva_mock_${i}`,
        monto: servicioData[i].precio,
        fecha: new Date(Date.now() - i * 86400000),
      });
    }
    console.log('✅ ingresos (10) - OK');

    // ==========================================
    // 11. PUNTOS CLIENTE (10)
    // ==========================================
    for (let i = 0; i < 10; i++) {
      const clienteId = i === 0 ? 'cliente_user_id' : `cliente_${i + 1}`;
      await setDoc(doc(db, 'puntos_cliente', clienteId), {
        puntos_acumulados: randomBetween(50, 2000),
      });
    }
    console.log('✅ puntos_cliente (10) - OK');

    console.log('\n🎉 ¡Todos los datos de prueba fueron cargados exitosamente!');
    alert('🎉 ¡Base de datos inicializada con 10 registros en cada colección!\n\nRevisa tu consola de Firebase para verificarlo.');
  } catch (error) {
    console.error('Error cargando datos:', error);
    alert('❌ Error al inicializar base de datos:\n' + (error as Error).message);
  }
}
