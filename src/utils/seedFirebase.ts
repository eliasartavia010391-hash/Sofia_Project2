import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

export async function seedFirestore() {
  try {
    console.log('Iniciando carga de datos mock en Firestore...');

    // 1. Amenidades
    const amenidades = [
      { id: 'wifi', nombre: 'Wi-Fi Rápido' },
      { id: 'parking', nombre: 'Parqueo' },
      { id: 'ac', nombre: 'Aire Acondicionado' },
      { id: 'coffee', nombre: 'Café' }
    ];
    for (const item of amenidades) {
      await setDoc(doc(db, 'amenidades', item.id), item);
    }

    // 2. Planes de suscripción
    const planes = [
      { id: 'basico', nombre_plan: 'Básico', precio: 0, limites: { max_servicios: 5, max_empleados: 1 } },
      { id: 'profesional', nombre_plan: 'Profesional', precio: 49, limites: { max_servicios: 99, max_empleados: 10 } }
    ];
    for (const item of planes) {
      await setDoc(doc(db, 'planes_suscripcion', item.id), item);
    }

    // 3. Comercio de Prueba
    const comercioId = 'comercio_1';
    await setDoc(doc(db, 'comercios', comercioId), {
      id: comercioId,
      user_id: 'comercio_user_id', // Mock user owner
      nombre_comercio: 'Aether Grooming Lab',
      descripcion: 'Laboratorio de estilo y cuidado personal masculino con toques clásicos y modernos.',
      direccion: '88 Wythe Ave, Brooklyn, NY 11249',
      geolocalizacion: { lat: 40.7219, lng: -73.9609 },
      categoria: 'Belleza y Cuidado',
      plan_suscripcion: 'profesional',
      amenidades: ['wifi', 'parking', 'ac', 'coffee'],
      created_at: new Date()
    });

    // 4. Empleados del Comercio
    const empleadoId = 'empleado_1';
    await setDoc(doc(db, 'empleados', empleadoId), {
      id: empleadoId,
      comercio_id: comercioId,
      user_id: 'empleado_user_id', // Relación con un Auth User
      nombre: 'Julian Vance',
      rol: 'administrador',
      puesto: 'Especialista en Cortes Clásicos'
    });

    // 5. Servicios del Comercio
    const servicios = [
      {
        id: 'serv_1',
        comercio_id: comercioId,
        nombre: 'Corte Arquitectónico',
        descripcion: 'Corte a tijera de precisión adaptado a su estructura facial. Incluye lavado y toalla caliente.',
        precio: 75,
        duracion_minutos: 45,
        empleados_asignados: [empleadoId]
      },
      {
        id: 'serv_2',
        comercio_id: comercioId,
        nombre: 'Afeitado Tradicional con Navaja',
        descripcion: 'Tratamiento con toalla caliente de múltiples pasos y aceites esenciales premium.',
        precio: 50,
        duracion_minutos: 30,
        empleados_asignados: [empleadoId]
      }
    ];
    for (const item of servicios) {
      await setDoc(doc(db, 'servicios', item.id), item);
    }

    // 6. Horarios Comercio
    // Agregamos horario de Martes a Sábado (2 a 6)
    for (let i = 2; i <= 6; i++) {
      await setDoc(doc(db, 'horarios_comercio', `${comercioId}_${i}`), {
        comercio_id: comercioId,
        dia_semana: i,
        hora_inicio: '10:00',
        hora_fin: '20:00'
      });
    }

    // 7. Horarios Empleado
    for (let i = 2; i <= 6; i++) {
      await setDoc(doc(db, 'horarios_empleado', `${empleadoId}_${i}`), {
        empleado_id: empleadoId,
        dia_semana: i,
        hora_inicio: '10:00',
        hora_fin: '18:00',
        hora_descanso_inicio: '14:00',
        hora_descanso_fin: '15:00'
      });
    }

    alert('¡Base de datos mock inicializada exitosamente en Firestore!');
  } catch (error) {
    console.error('Error cargando datos mock:', error);
    alert('Error al inicializar base de datos: ' + (error as Error).message);
  }
}
