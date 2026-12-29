/* Demostración del panel: ocupa el lugar de supabase-js con datos 100 % inventados, en memoria.
   Lo carga demo.html antes del script del panel. Nada de aquí toca la base real ni el almacenamiento del navegador. */
(() => {
  'use strict';
  const W = window;
  const VER = /[?&]ver=chofer\b/.test(location.search) ? 'chofer' : 'empresa';
  const poner = (obj, clave, valor) => Object.defineProperty(obj, clave, { configurable: true, writable: true, value: valor });
  const nada = () => {};

  /* ---------- Reloj: al abrir son las 8:05 a.m. en Caracas del último día laborable ---------- */
  const Real = Date;
  const marca = /^fino-demo:(\d+)$/.exec(W.name || '');   // lo deja el cambio de vista; al recargar a mano no está
  const inicio = marca ? Number(marca[1]) : Real.now();
  W.name = '';
  const dia = new Real(inicio - 4 * 3600000);             // la fecha de Caracas, leída en UTC
  while (dia.getUTCDay() === 0 || dia.getUTCDay() === 6) dia.setUTCDate(dia.getUTCDate() - 1);
  const desfase = Real.UTC(dia.getUTCFullYear(), dia.getUTCMonth(), dia.getUTCDate(), 12, 5) - inicio;
  const ahora = () => Real.now() + desfase;
  function Reloj(...a) {
    if (!new.target) return new Real(ahora()).toString();
    return Reflect.construct(Real, a.length ? a : [ahora()], new.target);
  }
  Reloj.prototype = Real.prototype;
  Reloj.now = ahora; Reloj.UTC = Real.UTC; Reloj.parse = Real.parse;
  W.Date = Reloj;

  /* ---------- Aislar el navegador: la demo comparte dominio con el panel real ---------- */
  const almacen = (inicial) => {
    const m = new Map(Object.entries(inicial));
    return {
      getItem: (k) => m.has(String(k)) ? m.get(String(k)) : null,
      setItem: (k, v) => { m.set(String(k), String(v)); },
      removeItem: (k) => { m.delete(String(k)); },
      clear: () => m.clear(),
      key: (i) => [...m.keys()][i] ?? null,
      get length() { return m.size; },
    };
  };
  Object.defineProperty(W, 'localStorage', { configurable: true, value: almacen({ fino_instalada: '1' }) });   // sin «instala la app»
  Object.defineProperty(W, 'sessionStorage', { configurable: true, value: almacen({}) });

  const suscripcion = {
    endpoint: 'https://demo.invalid/push',
    toJSON: () => ({ endpoint: 'https://demo.invalid/push', keys: { p256dh: 'demo', auth: 'demo' } }),
    unsubscribe: async () => true,
  };
  const registro = { pushManager: { getSubscription: async () => suscripcion, subscribe: async () => suscripcion }, showNotification: async () => {} };
  poner(navigator, 'serviceWorker', { register: async () => registro, ready: Promise.resolve(registro), getRegistration: async () => registro, addEventListener: nada, removeEventListener: nada });
  function Aviso() {}
  Aviso.permission = 'granted';   // «ya activados»: así no insiste ni pide permiso
  Aviso.requestPermission = async () => 'granted';
  poner(W, 'Notification', Aviso);
  poner(W, 'PushManager', function PushManager() {});
  poner(navigator, 'wakeLock', { request: async () => ({ release: async () => {} }) });

  /* ---------- Recorridos ya calculados sobre calles ---------- */
  const RUTAS_MAPA = {"manana1":{"paradas":[[10.22847,-68.01065],[10.21915,-68.00403],[10.20581,-68.00819],[10.19054,-68.00341],[10.17987,-68.00099]],"km":11.8,"min":22,"linea":[[10.22847,-68.01065],[10.22931,-68.01063],[10.22939,-68.01005],[10.22768,-68.00646],[10.22622,-68.00497],[10.2208,-68.00338],[10.21944,-68.00339],[10.21915,-68.00403],[10.21912,-68.00483],[10.21979,-68.00519],[10.22249,-68.00403],[10.22157,-68.00354],[10.21541,-68.00225],[10.21294,-68.0026],[10.21248,-68.00416],[10.21245,-68.00809],[10.2146,-68.00848],[10.21484,-68.00879],[10.20656,-68.0075],[10.20603,-68.01085],[10.2048,-68.01104],[10.20487,-68.00993],[10.20582,-68.01002],[10.20581,-68.00819],[10.20543,-68.00816],[10.20581,-68.00819],[10.20603,-68.01085],[10.2048,-68.01104],[10.20533,-68.00726],[10.18779,-68.0046],[10.18795,-68.00267],[10.19054,-68.00341],[10.19084,-68.00357],[10.19119,-68.00116],[10.19051,-68.00076],[10.19001,-67.99958],[10.18943,-67.99919],[10.18537,-67.99934],[10.18367,-67.99822],[10.1822,-67.99801],[10.17894,-67.99943],[10.17855,-68.00124],[10.17983,-68.00143],[10.17987,-68.00099]]},"manana2":{"paradas":[[10.25599,-67.95297],[10.24264,-67.95609],[10.22651,-67.95984],[10.17987,-68.00099]],"km":14.8,"min":30,"linea":[[10.25599,-67.95297],[10.25632,-67.95427],[10.2514,-67.9558],[10.2507,-67.9539],[10.24251,-67.95553],[10.24318,-67.95839],[10.24264,-67.95609],[10.24251,-67.95553],[10.23945,-67.95595],[10.23919,-67.95721],[10.23347,-67.95901],[10.22904,-67.95845],[10.22663,-67.95882],[10.22651,-67.95984],[10.22642,-67.96028],[10.22663,-67.95882],[10.22972,-67.95859],[10.22853,-67.96528],[10.22034,-67.9637],[10.20986,-67.96454],[10.20407,-67.96308],[10.19355,-67.97016],[10.18485,-67.96985],[10.18382,-67.97146],[10.18246,-67.97982],[10.18013,-67.98808],[10.17855,-68.00124],[10.17983,-68.00143],[10.17987,-68.00099]]},"tarde1":{"paradas":[[10.17987,-68.00099],[10.19054,-68.00341],[10.20581,-68.00819],[10.21915,-68.00403],[10.22847,-68.01065]],"km":11.2,"min":22,"linea":[[10.17987,-68.00099],[10.18001,-67.99969],[10.18373,-68.00011],[10.18889,-68.00123],[10.18875,-68.00282],[10.19054,-68.00341],[10.19084,-68.00357],[10.19078,-68.00492],[10.20658,-68.00732],[10.20603,-68.01085],[10.2048,-68.01104],[10.20487,-68.00993],[10.20582,-68.01002],[10.20581,-68.00819],[10.20543,-68.00816],[10.20581,-68.00819],[10.20603,-68.01085],[10.20841,-68.01132],[10.20891,-68.00759],[10.21529,-68.00865],[10.21567,-68.00643],[10.21667,-68.00657],[10.21703,-68.00535],[10.21979,-68.00519],[10.21912,-68.00483],[10.21915,-68.00403],[10.21925,-68.00374],[10.21969,-68.00411],[10.22104,-68.00363],[10.22241,-68.00398],[10.22157,-68.00354],[10.21541,-68.00225],[10.21286,-68.00264],[10.21245,-68.00455],[10.21245,-68.00809],[10.22847,-68.01065]]}};
  const SEDE = { lat: 10.17987, lng: -68.00099 };

  // Metros entre dos puntos cercanos
  const metros = (a, b) => Math.hypot((b[0] - a[0]) * 111320, (b[1] - a[1]) * 111320 * Math.cos(a[0] * Math.PI / 180));
  // Dónde va un carro que salió en «desde» a 30 km/h; al llegar vuelve a empezar
  function posicion(clave, desde) {
    const linea = RUTAS_MAPA[clave].linea;
    const tramos = linea.slice(1).map((p, i) => metros(linea[i], p));
    const total = tramos.reduce((a, b) => a + b, 0);
    let m = (Math.max(0, ahora() - Real.parse(desde)) / 1000 * (30 / 3.6)) % total, i = 0;
    while (i < tramos.length - 1 && m > tramos[i]) m -= tramos[i++];
    const a = linea[i], b = linea[i + 1], f = tramos[i] ? Math.min(1, m / tramos[i]) : 0;
    const rumbo = (Math.atan2((b[1] - a[1]) * Math.cos(a[0] * Math.PI / 180), b[0] - a[0]) * 180 / Math.PI + 360) % 360;
    return { lat: a[0] + (b[0] - a[0]) * f, lng: a[1] + (b[1] - a[1]) * f, rumbo: Math.round(rumbo) };
  }

  // El trazo de las rutas inventadas sale de aquí, sin depender del servidor de rutas
  const fetchReal = W.fetch?.bind(W);
  W.fetch = (url, op) => {
    const m = /router\.project-osrm\.org\/route\/v1\/driving\/([^?]+)/.exec(String(url));
    const pedido = m && m[1].split(';').map(c => c.split(',').reverse().map(n => Number(n).toFixed(5)).join()).join(';');
    const r = m && Object.values(RUTAS_MAPA).find(x => x.paradas.map(p => p.map(n => n.toFixed(5)).join()).join(';') === pedido);
    if (!r) return fetchReal(url, op);
    return Promise.resolve(new Response(JSON.stringify({ code: 'Ok', routes: [{ distance: r.km * 1000, duration: r.min * 60, geometry: { coordinates: r.linea.map(([a, b]) => [b, a]) } }] }), { headers: { 'Content-Type': 'application/json' } }));
  };

  /* ---------- Datos inventados (se arman en la primera consulta, cuando el panel ya definió sus cortes) ---------- */
  const EMPRESA = 'emp-demo', CARLOS = 'cho-carlos', ANDREA = 'cho-andrea', TEL = '0400-0000001';
  const UID = VER === 'chofer' ? 'usr-chofer' : 'usr-empresa';
  const AUTO = 'Registrado automáticamente', CANCELADA = 'Cancelado por el cliente';
  const BASE_MES = 1200, VALOR_DIA = 50, BASE_CHOFER = 200;

  const hoyF = () => new Real(ahora() - 4 * 3600000).toISOString().slice(0, 10);
  const masDias = (f, n) => new Real(Real.parse(f + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10);
  const finde = (f) => [0, 6].includes(new Real(f + 'T12:00:00Z').getUTCDay());
  // n días laborables desde f (negativo: hacia atrás)
  const habil = (f, n) => { for (let paso = Math.sign(n), q = Math.abs(n); q > 0;) { f = masDias(f, paso); if (!finde(f)) q--; } return f; };
  const iso = (f, hhmm) => new Real(f + 'T' + hhmm + ':00-04:00').toISOString();
  const suma = (l, k) => Math.round(l.reduce((t, x) => t + Number(x[k] || 0), 0) * 100) / 100;
  let serie = 0;
  const nuevoId = (p) => p + '-' + (++serie);

  // El corte de una fecha y los anteriores, sin pisarse
  function cortes(de, cuantos) {
    const lista = [];
    let c = de(hoyF());
    for (let i = 0; i < cuantos; i++) {
      const desdeViajes = inicioCorte(c.desde, c.hasta);
      lista.push({ desde: c.desde, hasta: c.hasta, ini: desdeViajes });
      const antes = masDias(desdeViajes, -1);
      c = { ...de(antes) };
      if (c.hasta > antes) c.hasta = antes;
    }
    return lista;
  }

  let D = null;
  function datos() {
    if (D) return D;
    // el punto fijo que trae el panel pasa a ser la sede inventada
    if (typeof HESPERIA !== 'undefined') Object.assign(HESPERIA, SEDE);
    const hoy = hoyF(), sig = habil(hoy, 1);

    const choferes = [
      { id: CARLOS, nombre: 'Carlos Demo', perfil_id: 'usr-chofer', telefono: TEL, placa: 'DEMO-01', activo: true },
      { id: ANDREA, nombre: 'Andrea Demo', perfil_id: 'usr-andrea', telefono: '0400-0000002', placa: 'DEMO-02', activo: true },
    ];
    const vehiculos = [
      { id: 'veh-1', placa: 'DEMO-01', marca_modelo: 'Sedán blanco', combustible: 'Gasolina', kilometraje_actual: 48250, proximo_cambio_aceite_km: 50000, activo: true },
      { id: 'veh-2', placa: 'DEMO-02', marca_modelo: 'Sedán blanco', combustible: 'Gasolina', kilometraje_actual: 31800, proximo_cambio_aceite_km: 35000, activo: true },
    ];
    const nombres = ['Ana P.', 'Luis G.', 'María Demo', 'José R.', 'Carmen Demo', 'Pedro M.', 'Rosa Demo', 'Miguel T.'];
    const puntos = [...RUTAS_MAPA.manana1.paradas.slice(0, -1), ...RUTAS_MAPA.manana2.paradas.slice(0, -1), [10.2001, -67.9902]];
    const pasajeros = nombres.map((nombre, i) => ({ id: 'pas-' + (i + 1), nombre, direccion: 'Urbanización Demo, casa ' + (i + 1), zona: 'Zona Demo', lat: puntos[i][0], lng: puntos[i][1], telefono: '0400-000000' + (i + 1) }));
    const rutas = [
      { id: 'ruta-1', nombre: 'Ruta 1', turno: 'Mañana', hora_inicio: '07:50:00', mapa: 'manana1', conductor: CARLOS, ids: ['pas-1', 'pas-2', 'pas-3', 'pas-4'] },
      { id: 'ruta-2', nombre: 'Ruta 2', turno: 'Mañana', hora_inicio: '07:50:00', mapa: 'manana2', conductor: ANDREA, ids: ['pas-5', 'pas-6', 'pas-7'] },
      { id: 'ruta-3', nombre: 'Ruta', turno: 'Tarde', hora_inicio: '18:00:00', mapa: 'tarde1', conductor: CARLOS, ids: ['pas-4', 'pas-3', 'pas-2', 'pas-1'] },
    ].map(r => ({ ...r, dias: 'Lunes a viernes', destino: r.turno === 'Mañana' ? 'Edificio Demo' : 'Casa de cada pasajero' }));
    const ejecuciones = [
      { id: 'eje-1', ruta_id: 'ruta-1', conductor_id: CARLOS, fecha: hoy, iniciada_en: iso(hoy, '07:52'), finalizada_en: null },
      { id: 'eje-2', ruta_id: 'ruta-2', conductor_id: ANDREA, fecha: hoy, iniciada_en: iso(hoy, '07:31'), finalizada_en: iso(hoy, '08:01') },
    ];
    const empresa = { id: EMPRESA, nombre: 'Empresa Demo', periodo_facturacion: 'Quincenal', tarifa_base_mensual_usd: BASE_MES, tarifa_por_pasajero_usd: null,
      rutas_incluidas_manana: 2, rutas_incluidas_tarde: 1, rutas_incluidas_noche: null, origen_predeterminado: 'Edificio Demo', hora_salida_predeterminada: '17:00:00' };

    const libre = habil(hoy, -5);   // el día no trabajado ya aprobado
    const dias = [{ id: 'dia-1', fecha: libre, motivo: 'Día libre de la empresa', estado: 'Aprobado', descuento_usd: VALOR_DIA, puede_quitar: false }];

    // Servicios extra ya hechos
    const lugares = ['Aeropuerto Demo', 'Centro Comercial Demo', 'Clínica Demo', 'Oficina Demo Norte'];
    const cobros = [20, 25, 15, 30, 18, 22, 25, 15, 20, 30], pagos = [8, 10, 7, 12, 8, 9, 10, 7, 8, 12];
    const hechos = [1, 3, 7, 11, 16, 21, 26, 31, 36, 41].map((n, i) => {
      const fecha = habil(hoy, -n);
      return { id: 'sv-' + (i + 1), fecha, hora: '14:00:00', origen: 'Edificio Demo', destino: lugares[i % lugares.length], num: 1 + i % 3,
        cobro: cobros[i], pago: pagos[i], ini: iso(fecha, '14:02'), fin: iso(fecha, '14:41'), km: 9.5 + i % 4, ids: nombres.slice(i % 6, i % 6 + 1 + i % 3).map((_, k) => 'pas-' + (i % 6 + 1 + k)) };
    });

    const solicitud = (o) => ({ id: nuevoId('sol'), empresa_id: EMPRESA, tipo: 'servicio_extra', estado: 'Pendiente', fecha: hoy, hora: null, turno: null, origen: null, destino: null,
      num_pasajeros: null, pasajeros_nombres: null, pasajero_ids: null, pasajero_id: null, mensaje: null, respuesta: null, sentido: null, creado_en: iso(habil(hoy, -1), '16:20'), modificada_en: null,
      aceptada_chofer: null, aceptada_placa: null, aceptada_telefono: null, aceptada_en: null, aceptada_por: null, asignada_en: null, soltada_en: null, soltada_chofer: null,
      servicio_iniciado_en: null, servicio_finalizado_en: null, ...o });
    const conPersonas = (ids) => ({ pasajero_ids: ids, num_pasajeros: ids.length, pasajeros_nombres: ids.map(id => pasajeros.find(p => p.id === id)?.nombre).filter(Boolean).join(', ') });
    const aceptada = { aceptada_chofer: 'Carlos Demo', aceptada_placa: 'DEMO-01', aceptada_telefono: TEL, aceptada_por: 'usr-chofer' };
    const solicitudes = [
      solicitud({ id: 'sol-pendiente', fecha: sig, hora: '17:00:00', origen: 'Edificio Demo', destino: 'Aeropuerto Demo', mensaje: 'Llevan equipaje.', creado_en: iso(hoy, '07:40'), ...conPersonas(['pas-8', 'pas-5']) }),
      solicitud({ id: 'sol-aceptada', estado: 'Aprobada', hora: '11:00:00', origen: 'Edificio Demo', destino: 'Clínica Demo', ...aceptada, aceptada_en: iso(habil(hoy, -1), '17:05'), ...conPersonas(['pas-6']) }),
      ...hechos.slice(0, 2).map(s => solicitud({ id: s.id, estado: 'Aprobada', fecha: s.fecha, hora: s.hora, origen: s.origen, destino: s.destino, ...aceptada,
        aceptada_en: iso(s.fecha, '10:15'), servicio_iniciado_en: s.ini, servicio_finalizado_en: s.fin, creado_en: iso(s.fecha, '09:30'), ...conPersonas(s.ids) })),
      solicitud({ tipo: 'aviso_pasajero', estado: 'Aprobada', respuesta: AUTO, fecha: sig, pasajero_id: 'pas-2', mensaje: 'Luis G. no viajará · Cita médica', creado_en: iso(hoy, '07:15') }),
    ];
    const mensajes = [
      ['usr-empresa', 'cliente', 'Empresa Demo', 'Buenos días, ¿pueden estar en la entrada principal?', '07:45'],
      ['usr-chofer', 'conductor', 'Carlos Demo', 'Buenos días. Sí, ahí estaré unos minutos antes.', '07:48'],
      ['usr-empresa', 'cliente', 'Empresa Demo', 'Perfecto, gracias.', '07:49'],
    ].map(([autor, autor_rol, autor_nombre, texto, h]) => ({ id: nuevoId('msj'), solicitud_id: 'sol-aceptada', autor, autor_rol, autor_nombre, texto, creado_en: iso(hoy, h) }));

    // Viajes de las últimas 3 semanas: las rutas van en la base ($0); los extras se cobran aparte
    const viajes = [];
    for (let n = 1; n <= 15; n++) {
      const fecha = habil(hoy, -n);
      if (fecha === libre) continue;
      rutas.forEach(r => viajes.push({ id: 'vj-' + r.id + '-' + fecha, fecha, hora: r.hora_inicio, turno: r.turno, conductor_id: r.conductor, es_viaje_extra: false,
        pasajeros: r.ids.map(id => pasajeros.find(p => p.id === id).nombre).join(', '), origen: r.turno === 'Mañana' ? 'Urbanización Demo' : 'Edificio Demo',
        destino: r.turno === 'Mañana' ? 'Edificio Demo' : 'Urbanización Demo', distancia_km: RUTAS_MAPA[r.mapa].km, estado: 'Completado', monto_cobro_usd: 0, mi_pago_usd: 0, en_base: true }));
    }
    hechos.forEach(s => viajes.push({ id: 'vj-' + s.id, fecha: s.fecha, hora: s.hora, turno: null, conductor_id: CARLOS, es_viaje_extra: true,
      pasajeros: s.ids.map(id => pasajeros.find(p => p.id === id).nombre).join(', '), origen: s.origen, destino: s.destino, distancia_km: s.km,
      estado: 'Completado', monto_cobro_usd: s.cobro, mi_pago_usd: s.pago, en_base: false }));

    // Empresa: dos facturas pagadas y una por pagar (la quincena en curso todavía no tiene)
    const periodos = cortes(quincenaC, 4).slice(1);
    const facturas = [], renglones = [];
    periodos.forEach((p, i) => {
      const extras = hechos.filter(s => s.fecha >= p.ini && s.fecha <= p.hasta);
      const base = BASE_MES / 2 - (libre >= p.desde && libre <= p.hasta ? VALOR_DIA : 0);
      const id = 'fac-' + (3 - i);
      facturas.push({ id, empresa_id: EMPRESA, numero: 'DEMO-00' + (3 - i), desde: p.desde, hasta: p.hasta, base_usd: base, monto_usd: base + suma(extras, 'cobro'),
        vence: masDias(p.hasta, 10), pagada: i > 0, pagada_en: i > 0 ? masDias(p.hasta, 3) : null, visible_cliente: true, archivo: null });
      extras.forEach((s, k) => renglones.push({ id: id + '-' + k, factura_id: id, fecha: s.fecha, categoria: 'Extra transporte', descripcion: s.origen + ' → ' + s.destino, monto_usd: s.cobro, orden: k + 1 }));
    });

    // Chofer: el corte en curso y el anterior, ya pagado. Nunca lleva lo que paga la empresa
    const [actual, pasado] = cortes(quincenaCorte, 2);
    const dentro = (p) => (s) => s.fecha >= p.ini && s.fecha <= p.hasta;
    const fAdelanto = [habil(hoy, -2), actual.ini].sort()[1];
    const adelantos = [
      { conductor_id: CARLOS, fecha: fAdelanto, concepto: 'Adelanto de quincena', monto_usd: 20, liquidado: false },
      { conductor_id: CARLOS, fecha: masDias(pasado.desde, -7), concepto: 'Repuesto', monto_usd: 15, liquidado: true },
    ];
    const misPagos = [{ desde: pasado.desde, hasta: pasado.hasta, pagada_en: [masDias(pasado.hasta, 2), hoy].sort()[0],
      neto_usd: BASE_CHOFER + suma(hechos.filter(dentro(pasado)), 'pago'), comprobante: null }];

    const cambios = [{ id: 'ace-1', vehiculo_id: 'veh-1', fecha: habil(hoy, -30), km: 45000, tipo_aceite: '15W-40 semisintético', filtro_aceite: true, intervalo_km: 5000, taller: 'Taller Demo', notas: null, creado_en: iso(habil(hoy, -30), '10:00') }];

    return D = { choferes, vehiculos, pasajeros, rutas, ejecuciones, empresa, dias, hechos, solicitudes, mensajes, viajes, facturas, renglones,
      actual, pasado, adelantos, misPagos, cambios, avisosRuta: [], ubicaciones: [], abordajes: [],
      metodos: [
        { id: 'mp-1', tipo: 'Transferencia', nombre: 'Banco de Ejemplo', titular: 'Transporte Demo', documento: 'J-00000000-0', banco: 'Banco de Ejemplo', cuenta: '0000-0000-00-0000000000', empresa_ids: null, activo: true, orden: 1 },
        { id: 'mp-2', tipo: 'Pago móvil', nombre: 'Pago móvil de ejemplo', titular: 'Transporte Demo', documento: 'J-00000000-0', banco: 'Banco de Ejemplo', telefono: TEL, empresa_ids: null, activo: true, orden: 2 },
      ], pagosEmpresa: [] };
  }

  /* ---------- Vistas que comparten las consultas y las funciones ---------- */
  const chofer = (id) => datos().choferes.find(c => c.id === id);
  const persona = (id) => datos().pasajeros.find(p => p.id === id);
  const ausente = (id, fecha, turno) => datos().solicitudes.some(s => s.tipo === 'aviso_pasajero' && s.estado !== 'Rechazada' && s.fecha === fecha && s.pasajero_id === id && (!s.turno || s.turno === turno));
  const ejecDe = (rutaId) => datos().ejecuciones.filter(e => e.ruta_id === rutaId && e.fecha === hoyF()).pop();
  const enCurso = () => datos().ejecuciones.filter(e => e.fecha === hoyF() && !e.finalizada_en);
  const filasRuta = (fecha) => datos().rutas.filter(r => r.conductor === CARLOS).flatMap(r => r.ids.map((id, i) => {
    const p = persona(id);
    return { ruta_id: r.id, ruta: r.nombre, turno: r.turno, hora_inicio: r.hora_inicio, destino: r.destino, dias: r.dias, orden: i + 1,
      pasajero_id: id, pasajero: p.nombre, direccion: p.direccion, zona: p.zona, lat: p.lat, lng: p.lng, ausente: ausente(id, fecha, r.turno),
      sede: 'Edificio Demo', sede_lat: SEDE.lat, sede_lng: SEDE.lng };
  }));
  // Dónde va Carlos: sobre su ruta en curso o, si no, sobre la que sigue
  function miPosicion() {
    const e = enCurso().find(x => x.conductor_id === CARLOS);
    const ruta = e ? datos().rutas.find(r => r.id === e.ruta_id) : datos().rutas[2];
    return { ...posicion(ruta.mapa, e?.iniciada_en || new Real(ahora()).toISOString()), moviendo: !!e };
  }

  // Geolocalización inventada: nunca pide permiso
  const lectura = () => {
    const p = miPosicion();
    return { coords: { latitude: p.lat, longitude: p.lng, accuracy: 10, heading: p.rumbo, speed: p.moviendo ? 30 / 3.6 : 0 }, timestamp: ahora() };
  };
  let vigia = 0;
  const vigias = new Map();
  poner(navigator, 'geolocation', {
    getCurrentPosition: (ok) => setTimeout(() => ok(lectura()), 100),
    watchPosition: (ok) => {
      const id = ++vigia;
      setTimeout(() => ok(lectura()), 100);
      vigias.set(id, setInterval(() => ok(lectura()), 3000));
      return id;
    },
    clearWatch: (id) => { clearInterval(vigias.get(id)); vigias.delete(id); },
  });

  // Cada tabla se arma según la vista: aquí no hay permisos de la base que recorten
  const esChofer = VER === 'chofer';
  const mio = (l) => esChofer ? l.filter(x => x.conductor_id === CARLOS) : [];
  const TABLAS = {
    perfiles: () => [{ id: UID, nombre_completo: esChofer ? 'Carlos Demo' : 'Empresa Demo', rol: esChofer ? 'conductor' : 'cliente', empresa_id: esChofer ? null : EMPRESA }],
    solicitudes: () => esChofer ? [] : datos().solicitudes,
    facturas_empresas: () => esChofer ? [] : datos().facturas,
    facturas_empresas_renglones: () => esChofer ? [] : datos().renglones,
    metodos_pago: () => esChofer ? [] : datos().metodos,
    pagos_empresa: () => esChofer ? [] : datos().pagosEmpresa,
    mensajes_servicio: () => datos().mensajes,
    conductores: () => esChofer ? [chofer(CARLOS)] : [],
    vehiculos: () => esChofer ? datos().vehiculos.slice(0, 1) : [],
    cambios_aceite: () => esChofer ? datos().cambios : [],
    mi_ruta: () => esChofer ? filasRuta(hoyF()) : [],
    mis_viajes: () => mio(datos().viajes).map(({ monto_cobro_usd, ...v }) => v),
    viaje_puntos: () => mio(datos().viajes).filter(v => v.es_viaje_extra).flatMap(v => [
      { viaje_id: v.id, orden: 1, nombre: v.origen, lat: SEDE.lat, lng: SEDE.lng },
      { viaje_id: v.id, orden: 2, nombre: v.destino, lat: datos().pasajeros[2].lat, lng: datos().pasajeros[2].lng },
    ]),
    ruta_ejecuciones: () => mio(datos().ejecuciones),
    ruta_avisos_chofer: () => esChofer ? datos().avisosRuta : [],
    adelantos_conductores: () => mio(datos().adelantos),
    ubicaciones_vivas: () => datos().ubicaciones,
  };

  /* ---------- Consultas encadenadas sobre las tablas en memoria ---------- */
  const copia = (x) => x === undefined ? null : JSON.parse(JSON.stringify(x));
  const igual = (a, b) => a == null || b == null ? a === b : String(a) === String(b);
  const OPS = {
    eq: (a, b) => a != null && igual(a, b),
    neq: (a, b) => a != null && !igual(a, b),
    gt: (a, b) => a != null && a > b,
    gte: (a, b) => a != null && a >= b,
    lt: (a, b) => a != null && a < b,
    lte: (a, b) => a != null && a <= b,
    in: (a, b) => (Array.isArray(b) ? b : String(b).replace(/[()"]/g, '').split(',')).some(x => igual(a, x)),
    is: (a, b) => b === null || b === 'null' ? a == null : String(a) === String(b),
  };

  // Lo que la base completa sola al guardar
  function completar(tabla, fila) {
    const nueva = { id: nuevoId(tabla), creado_en: new Real(ahora()).toISOString(), ...copia(fila) };
    if (tabla !== 'solicitudes') return nueva;
    const s = Object.assign({ estado: 'Pendiente', hora: null, turno: null, sentido: null, respuesta: null, origen: null, destino: null, mensaje: null,
      num_pasajeros: null, pasajero_ids: null, pasajero_id: null, modificada_en: null, aceptada_chofer: null, aceptada_por: null, servicio_iniciado_en: null, servicio_finalizado_en: null }, nueva);
    if (s.pasajero_ids) Object.assign(s, { num_pasajeros: s.pasajero_ids.length, pasajeros_nombres: s.pasajero_ids.map(id => persona(id)?.nombre).filter(Boolean).join(', ') });
    if (s.tipo === 'aviso_pasajero') Object.assign(s, { estado: 'Aprobada', respuesta: AUTO });
    return s;
  }

  function from(tabla) {
    const filtros = [], orden = [];
    let accion = 'select', datosNuevos = null, opciones = {}, desde = 0, hasta = Infinity, una = '', pidenFilas = false;
    function correr() {
      if (!TABLAS[tabla]) {
        console.warn('demo: falta la tabla ' + tabla);
        return { data: una ? null : [], count: 0, error: null };
      }
      const base = TABLAS[tabla](), pasa = (f) => filtros.every(cumple => cumple(f));
      let filas;
      if (accion === 'insert' || accion === 'upsert') {
        const clave = opciones.onConflict || (tabla === 'ubicaciones_vivas' ? 'conductor_id' : 'id');
        filas = [].concat(datosNuevos).map(x => {
          const ya = accion === 'upsert' && base.find(f => x[clave] != null && igual(f[clave], x[clave]));
          if (ya) return Object.assign(ya, copia(x));
          const nueva = completar(tabla, x);
          base.push(nueva);
          return nueva;
        });
      } else {
        filas = base.filter(pasa);
        if (accion === 'update') filas.forEach(f => Object.assign(f, copia(datosNuevos)));
        if (accion === 'delete') filas.forEach(f => base.splice(base.indexOf(f), 1));
      }
      if (accion !== 'select' && !pidenFilas) return { data: null, error: null };
      const total = filas.length;
      if (opciones.head) return { data: null, count: total, error: null };
      filas = [...filas].sort((a, b) => {
        for (const [col, asc] of orden) {
          const x = a[col] ?? '', y = b[col] ?? '';
          if (x !== y) return (x < y ? -1 : 1) * (asc ? 1 : -1);
        }
        return 0;
      }).slice(desde, hasta);
      if (una === 'single' && filas.length !== 1) return { data: null, error: { message: 'No se encontró el registro' } };
      return { data: copia(una ? filas[0] : filas), count: total, error: null };
    }
    const filtro = (op) => (col, val) => { filtros.push(f => OPS[op](f[col], val)); return q; };
    const escribir = (tipo) => (x, o) => { accion = tipo; datosNuevos = x; opciones = o || {}; return q; };
    const q = {
      select: (_, o) => { if (accion === 'select') opciones = o || {}; else pidenFilas = true; return q; },
      insert: escribir('insert'), update: escribir('update'), upsert: escribir('upsert'),
      delete: () => { accion = 'delete'; return q; },
      not: (col, op, val) => { filtros.push(f => !OPS[op](f[col], val)); return q; },
      or: (texto) => {
        const partes = String(texto).split(/,(?![^()]*\))/).map(p => { const [col, op, ...v] = p.split('.'); return [col, op, v.join('.')]; });
        filtros.push(f => partes.some(([col, op, v]) => OPS[op]?.(f[col], v)));
        return q;
      },
      order: (col, o) => { orden.push([col, o?.ascending !== false]); return q; },
      limit: (n) => { hasta = desde + n; return q; },
      range: (a, b) => { desde = a; hasta = b + 1; return q; },
      single: () => { una = 'single'; return q; },
      maybeSingle: () => { una = 'maybe'; return q; },
      then: (bien, mal) => Promise.resolve().then(correr).then(bien, mal),
    };
    Object.keys(OPS).forEach(op => { q[op] = filtro(op); });
    return q;
  }

  /* ---------- Funciones de la base ---------- */
  const fallo = (message) => ({ fallo: message });
  const solicitudDe = (id) => datos().solicitudes.find(s => s.id === id);
  const ahoraIso = () => new Real(ahora()).toISOString();
  const avisoRuta = (rutaId) => {
    let a = datos().avisosRuta.find(x => x.ruta_id === rutaId && x.fecha === hoyF());
    if (!a) datos().avisosRuta.push(a = { ruta_id: rutaId, fecha: hoyF(), en_camino_en: null, llegada_en: null });
    return a;
  };
  const extrasChofer = () => datos().solicitudes.filter(s => s.tipo === 'servicio_extra' && s.estado !== 'Rechazada' && s.fecha >= hoyF());
  // A quién puede marcar el chofer: su ruta y sus extras en curso
  const marcaDe = (id, pasajero) => datos().abordajes.find(a => a.id === id && a.pasajero_id === pasajero);
  const abordajes = () => {
    if (VER !== 'chofer') return [];
    const fila = (rutaId, solicitudId, pasajero_id, orden) => {
      const m = marcaDe(rutaId || solicitudId, pasajero_id);
      return { ruta_id: rutaId, solicitud_id: solicitudId, pasajero_id, orden, estado: m ? m.estado : null, marcado_en: m ? m.marcado_en : null,
        espera_seg: m && m.estado === 'esperando' ? Math.max(0, Math.round(300 - (ahora() - Real.parse(m.marcado_en)) / 1000)) : null };
    };
    const rutas = enCurso().filter(e => e.conductor_id === CARLOS).flatMap(e => filasRuta(hoyF()).filter(x => x.ruta_id === e.ruta_id && !x.ausente)
      .map(x => fila(x.ruta_id, null, x.pasajero_id, x.orden)));
    const extras = extrasChofer().filter(s => s.aceptada_por === 'usr-chofer' && s.servicio_iniciado_en && !s.servicio_finalizado_en)
      .flatMap(s => (s.pasajero_ids || []).map((id, i) => fila(null, s.id, id, i + 1)));
    return [...rutas, ...extras];
  };
  // Teléfonos: solo los de quien lleva hoy, hasta que finalice
  const telefonos = () => {
    if (VER !== 'chofer') return [];
    const fila = (ruta_id, solicitud_id, pasajero_id, orden) => ({ ruta_id, solicitud_id, pasajero_id, orden, telefono: persona(pasajero_id).telefono });
    const rutas = filasRuta(hoyF()).filter(x => !x.ausente && !ejecDe(x.ruta_id)?.finalizada_en).map(x => fila(x.ruta_id, null, x.pasajero_id, x.orden));
    const extras = extrasChofer().filter(s => s.aceptada_por === 'usr-chofer' && s.fecha === hoyF() && !s.servicio_finalizado_en)
      .flatMap(s => (s.pasajero_ids || []).map((id, i) => fila(null, s.id, id, i + 1)));
    return [...rutas, ...extras];
  };
  const cobroChofer = () => {
    const d = datos(), a = d.actual;
    const filas = [];
    for (let f = a.ini; f < hoyF(); f = masDias(f, 1)) {
      if (finde(f) || d.dias.some(x => x.fecha === f && x.estado === 'Aprobado')) continue;
      d.rutas.filter(r => r.conductor === CARLOS).forEach(r => filas.push({ fecha: f, tipo: 'base', descripcion: r.turno === 'Tarde' ? 'Ruta de la tarde' : r.nombre + ' de la mañana', hora: r.hora_inicio, monto_usd: 0 }));
    }
    d.hechos.filter(s => s.fecha >= a.ini && s.fecha <= a.hasta).forEach(s => filas.push({ fecha: s.fecha, tipo: 'extra', descripcion: 'Servicio extra: ' + s.destino, hora: s.hora, monto_usd: s.pago }));
    d.adelantos.filter(x => !x.liquidado).forEach(x => filas.push({ fecha: x.fecha, tipo: 'descuento', descripcion: x.concepto, hora: null, monto_usd: x.monto_usd }));
    return filas;
  };

  const RPC = {
    registrar_error: () => null,
    push_registrar: () => null,
    push_existe: () => true,
    push_clave_publica: () => 'ZGVtbw',

    /* Empresa */
    cliente_opciones: () => ['menu_lateral', 'turnos', 'dias_no_trabajados', 'compacto', 'grafico'],
    cliente_empresa: () => [datos().empresa],
    cliente_rutas: () => datos().rutas.map(r => ({ id: r.id, nombre: r.nombre, turno: r.turno, hora_inicio: r.hora_inicio, destino: r.destino, dias: r.dias,
      chofer: chofer(r.conductor).nombre, placa: chofer(r.conductor).placa, vehiculo: 'Sedán blanco',
      paradas: r.ids.map((id, i) => { const p = persona(id); return { orden: i + 1, nombre: p.nombre, lat: p.lat, lng: p.lng, ausente: ausente(id, hoyF(), r.turno) }; }) })),
    cliente_estado_rutas: () => datos().rutas.map(r => {
      const e = ejecDe(r.id);
      return { ruta_id: r.id, estado: !e ? 'programada' : e.finalizada_en ? 'finalizada' : 'en_curso', iniciada_en: e?.iniciada_en || null, finalizada_en: e?.finalizada_en || null,
        pasajeros: r.ids.length, ausentes: r.ids.filter(id => ausente(id, hoyF(), r.turno)).length };
    }),
    cliente_en_vivo: () => enCurso().map(e => {
      const r = datos().rutas.find(x => x.id === e.ruta_id), c = chofer(r.conductor), p = posicion(r.mapa, e.iniciada_en);
      return { ruta_id: r.id, ruta: r.nombre, tipo: 'ruta', chofer: c.nombre, placa: c.placa, lat: p.lat, lng: p.lng, rumbo: p.rumbo, velocidad_kmh: 30, actualizado_en: ahoraIso() };
    }),
    cliente_viajes: ({ p_desde, p_hasta }) => datos().viajes.filter(v => (!p_desde || v.fecha >= p_desde) && (!p_hasta || v.fecha <= p_hasta))
      .sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora))
      .map(v => ({ id: v.id, fecha: v.fecha, hora: v.hora, chofer: chofer(v.conductor_id).nombre, placa: chofer(v.conductor_id).placa, pasajeros: v.pasajeros, origen: v.origen,
        destino: v.destino, estado: v.estado, es_viaje_extra: v.es_viaje_extra, monto_cobro_usd: v.monto_cobro_usd })),
    cliente_viajes_hoy: () => [],
    resumen_corte: ({ p_factura }) => {
      const f = datos().facturas.find(x => x.id === p_factura), m = new Map();
      if (!f) return null;
      const sumar = (fecha, k) => { if (!m.has(fecha)) m.set(fecha, { fecha, manana: 0, tarde: 0, noche: 0, fijos: 0, extras: 0 }); m.get(fecha)[k]++; };
      datos().viajes.filter(v => !v.es_viaje_extra && v.fecha >= f.desde && v.fecha <= f.hasta).forEach(v => sumar(v.fecha, v.turno === 'Tarde' ? 'tarde' : 'manana'));
      datos().renglones.filter(r => r.factura_id === f.id).forEach(r => sumar(r.fecha, 'extras'));
      return { dias: [...m.values()].sort((x, y) => x.fecha.localeCompare(y.fecha)), sin_servicio: datos().dias.map(d => d.fecha).filter(d => d >= f.desde && d <= f.hasta), faltan: null, parcial: f.hasta >= hoyF() };
    },
    cliente_pasajeros: () => datos().pasajeros.map(p => ({ id: p.id, nombre: p.nombre,
      rutas: datos().rutas.filter(r => r.ids.includes(p.id)).map(r => r.turno === 'Tarde' ? 'Ruta de la tarde' : r.nombre).join(' · ') })),
    cliente_servicios_extra_historial: () => datos().hechos.map(s => ({ fecha: s.fecha, origen: s.origen, destino: s.destino, chofer: 'Carlos Demo', placa: 'DEMO-01',
      num_pasajeros: s.num, servicio_iniciado_en: s.ini, servicio_finalizado_en: s.fin, precio_usd: s.cobro })),
    cliente_dias_no_trabajados: () => datos().dias,
    cliente_agregar_dias_no_trabajados: ({ p_fechas, p_motivo }) => {
      const nuevas = p_fechas.filter(f => !datos().dias.some(d => d.fecha === f));
      if (!nuevas.length) return fallo('Ese día ya está marcado.');
      nuevas.forEach(fecha => datos().dias.push({ id: nuevoId('dia'), fecha, motivo: p_motivo, estado: 'Pendiente', descuento_usd: 0, puede_quitar: true }));
      return nuevas.length;
    },
    cliente_quitar_dia_no_trabajado: ({ p_id }) => { const i = datos().dias.findIndex(d => d.id === p_id); if (i >= 0) datos().dias.splice(i, 1); return null; },
    cliente_cancelar_extra: ({ p_id }) => { Object.assign(solicitudDe(p_id), { estado: 'Rechazada', respuesta: CANCELADA }); return null; },
    cliente_modificar_extra: (a) => {
      const s = solicitudDe(a.p_id);
      Object.assign(s, { fecha: a.p_fecha, hora: a.p_hora, origen: a.p_origen, destino: a.p_destino, mensaje: a.p_mensaje, modificada_en: ahoraIso(), pasajero_ids: a.p_pasajeros,
        num_pasajeros: a.p_pasajeros ? a.p_pasajeros.length : a.p_numero, pasajeros_nombres: a.p_pasajeros ? a.p_pasajeros.map(id => persona(id)?.nombre).join(', ') : null });
      return null;
    },
    cliente_cancelar_aviso: ({ p_id }) => { const l = datos().solicitudes, i = l.findIndex(s => s.id === p_id); if (i >= 0) l.splice(i, 1); return null; },
    cliente_sin_traslado_hoy: () => ({ viajes: [], ya: false }),

    cliente_reportar_pago: (a) => {
      const l = datos().pagosEmpresa, id = nuevoId('pago');
      l.filter(p => p.factura_id === a.p_factura && p.estado === 'Por revisar').forEach(p => { p.estado = 'Reemplazado'; });
      l.push({ id, factura_id: a.p_factura, empresa_id: EMPRESA, archivo: a.p_archivo, metodo: datos().metodos.find(m => m.id === a.p_metodo)?.nombre || null, referencia: a.p_referencia, nota: a.p_nota, estado: 'Por revisar', motivo: null, creado_en: ahoraIso() });
      return id;
    },
    admin_revisar_pago: ({ p_pago, p_confirmar, p_motivo }) => {
      const p = datos().pagosEmpresa.find(x => x.id === p_pago);
      if (p) Object.assign(p, { estado: p_confirmar ? 'Confirmado' : 'Rechazado', motivo: p_motivo });
      return null;
    },

    /* Chofer */
    chofer_ruta_siguiente: () => { const f = habil(hoyF(), 1); return filasRuta(f).map(x => ({ ...x, fecha: f, cambio_lista: false })); },
    chofer_servicios_extra: () => extrasChofer().map(s => {
      const mia = s.aceptada_por === 'usr-chofer';
      return { id: s.id, empresa: 'Empresa Demo', estado: s.estado, fecha: s.fecha, hora: s.hora, origen: s.origen, destino: s.destino, num_pasajeros: s.num_pasajeros, mensaje: s.mensaje,
        creado_en: s.creado_en, modificada_en: s.modificada_en, aceptada_chofer: s.aceptada_chofer, aceptada_por_mi: mia, aceptada_en: s.aceptada_en, asignada_en: s.asignada_en,
        servicio_iniciado_en: s.servicio_iniciado_en, servicio_finalizado_en: s.servicio_finalizado_en, por_km: false, km_recorridos: null, mi_pago_usd: null, registrado: false };
    }),
    chofer_extra_pasajeros: () => extrasChofer().flatMap(s => (s.pasajero_ids || []).map((id, i) => {
      const p = persona(id);
      return { solicitud_id: s.id, orden: i + 1, nombre: p.nombre, zona: p.zona, direccion: p.direccion, lat: p.lat, lng: p.lng };
    })),
    mi_cobro_detalle: () => cobroChofer(),
    mi_cobro_quincena: () => {
      const f = cobroChofer(), extras = f.filter(x => x.tipo === 'extra'), desc = suma(f.filter(x => x.tipo === 'descuento'), 'monto_usd');
      return [{ desde: datos().actual.desde, hasta: datos().actual.hasta, base_usd: BASE_CHOFER, extras_usd: suma(extras, 'monto_usd'), servicios_extra: extras.length,
        servicios_extra_usd: suma(extras, 'monto_usd'), descuentos_usd: desc, neto_usd: BASE_CHOFER + suma(extras, 'monto_usd') - desc }];
    },
    mis_pagos: () => datos().misPagos,
    mis_servicios_extra_historial: () => {
      const d = datos();
      return d.hechos.flatMap(s => {
        const p = [d.actual, d.pasado].find(c => s.fecha >= c.ini && s.fecha <= c.hasta);
        return !p ? [] : [{ quincena_desde: p.desde, quincena_hasta: p.hasta, fecha: s.fecha, empresa: 'Empresa Demo', origen: s.origen, destino: s.destino, num_pasajeros: s.num,
          por_km: false, km_recorridos: s.km, servicio_iniciado_en: s.ini, servicio_finalizado_en: s.fin, mi_pago_usd: s.pago, registrado: true }];
      });
    },
    iniciar_ruta: ({ p_ruta_id }) => {
      if (!ejecDe(p_ruta_id)) datos().ejecuciones.push({ id: nuevoId('eje'), ruta_id: p_ruta_id, conductor_id: CARLOS, fecha: hoyF(), iniciada_en: ahoraIso(), finalizada_en: null });
      return null;
    },
    finalizar_ruta: ({ p_ejecucion_id }) => { const e = datos().ejecuciones.find(x => x.id === p_ejecucion_id); if (e) e.finalizada_en = ahoraIso(); return null; },
    chofer_ya_voy: ({ p_ruta_id }) => { avisoRuta(p_ruta_id).en_camino_en = ahoraIso(); return null; },
    chofer_ya_llegue: ({ p_ruta_id }) => { avisoRuta(p_ruta_id).llegada_en = ahoraIso(); return null; },
    chofer_avisar_ruta: ({ p_ruta_id }) => { avisoRuta(p_ruta_id); return null; },
    chofer_ordenar_ruta: ({ p_ruta_id, p_ids }) => {
      const r = datos().rutas.find(x => x.id === p_ruta_id);
      r.ids = [...p_ids, ...r.ids.filter(id => !p_ids.includes(id))];
      return null;
    },
    aceptar_servicio_extra: ({ p_id }) => {
      Object.assign(solicitudDe(p_id), { estado: 'Aprobada', aceptada_chofer: 'Carlos Demo', aceptada_placa: 'DEMO-01', aceptada_telefono: TEL, aceptada_por: 'usr-chofer', aceptada_en: ahoraIso() });
      return null;
    },
    soltar_servicio_extra: ({ p_id }) => {
      Object.assign(solicitudDe(p_id), { aceptada_chofer: null, aceptada_placa: null, aceptada_telefono: null, aceptada_por: null, aceptada_en: null, soltada_en: ahoraIso(), soltada_chofer: 'Carlos Demo' });
      return null;
    },
    iniciar_servicio_extra: ({ p_id }) => { solicitudDe(p_id).servicio_iniciado_en = ahoraIso(); return null; },
    finalizar_servicio_extra: ({ p_id }) => { solicitudDe(p_id).servicio_finalizado_en = ahoraIso(); return null; },
    registrar_cambio_aceite_chofer: (a) => {
      const d = datos(), v = d.vehiculos[0];
      d.cambios.unshift({ id: nuevoId('ace'), vehiculo_id: v.id, fecha: a.p_fecha, km: a.p_km, tipo_aceite: a.p_tipo, filtro_aceite: a.p_filtro, intervalo_km: a.p_intervalo, taller: a.p_taller, notas: a.p_notas, creado_en: ahoraIso() });
      Object.assign(v, { kilometraje_actual: a.p_corregir ? a.p_km : Math.max(v.kilometraje_actual, a.p_km), proximo_cambio_aceite_km: a.p_km + a.p_intervalo });
      return null;
    },
    chofer_mi_perfil: () => {
      if (!esChofer) return null;
      const d = datos(), c = chofer(CARLOS), v = d.vehiculos[0], en = (n) => masDias(hoyF(), n);
      return { id: c.id, nombre: c.nombre, cedula: 'V-00000000', telefono: c.telefono, carro: { placa: v.placa, marca_modelo: v.marca_modelo, puestos: 4, combustible: v.combustible },
        papeles: [['Licencia', false, 420], ['Certificado médico', false, 200], ['Seguro', true, 24], ['Trimestres', true, 75], ['Revisión', true, 160]].map(([nombre, del_carro, n]) => ({ nombre, del_carro, vence: en(n) })),
        rutas: d.rutas.filter(r => r.conductor === CARLOS).map(r => ({ nombre: r.nombre, turno: r.turno, hora: r.hora_inicio, dias: r.dias, empresa: d.empresa.nombre })),
        rutas_hechas: 38, extras_hechos: d.hechos.length };
    },
    chofer_cambiar_telefono: ({ p_telefono }) => { chofer(CARLOS).telefono = p_telefono; return p_telefono; },
    chofer_abordajes: () => abordajes(),
    chofer_telefonos: () => telefonos(),
    chofer_marcar_abordaje: ({ p_ruta, p_solicitud, p_pasajero, p_estado }) => {
      const l = datos().abordajes, id = p_ruta || p_solicitud, i = l.indexOf(marcaDe(id, p_pasajero));
      if (i >= 0) l.splice(i, 1);
      if (!p_estado) return null;
      const marcado_en = ahoraIso();
      l.push({ id, pasajero_id: p_pasajero, estado: p_estado, marcado_en });
      return marcado_en;
    },
    enviar_mensaje_servicio: ({ p_solicitud, p_texto }) => {
      datos().mensajes.push({ id: nuevoId('msj'), solicitud_id: p_solicitud, autor: UID, autor_rol: esChofer ? 'conductor' : 'cliente',
        autor_nombre: esChofer ? 'Carlos Demo' : 'Empresa Demo', texto: p_texto, creado_en: ahoraIso() });
      return null;
    },
  };

  async function rpc(nombre, args = {}) {
    if (!RPC[nombre]) {
      console.warn('demo: falta la función ' + nombre);
      return { data: [], error: null };
    }
    const r = RPC[nombre](args);
    return r?.fallo ? { data: null, error: { message: r.fallo } } : { data: copia(r), error: null };
  }

  const canal = () => { const c = { on: () => c, subscribe: () => c, unsubscribe: nada }; return c; };
  const sinArchivo = { data: null, error: { message: 'En la demostración no hay archivos' } };
  const sesion = { user: { id: UID, email: 'demo@demo.invalid' } };
  const cliente = {
    from, rpc,
    channel: canal,
    removeChannel: nada,
    storage: { from: () => ({ createSignedUrl: async () => sinArchivo, upload: async () => sinArchivo, remove: async () => ({ data: [], error: null }) }) },
    auth: {
      getSession: async () => ({ data: { session: sesion }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: nada } } }),
      // «Salir» vuelve a entrar en la misma vista, con el reloj donde iba
      signOut: async () => { setTimeout(() => recargar(VER), 0); return { error: null }; },
      signInWithPassword: async () => ({ data: { session: sesion }, error: null }),
      updateUser: async () => ({ data: null, error: { message: 'En la demostración no se cambia la contraseña' } }),
      resetPasswordForEmail: async () => ({ data: null, error: { message: 'En la demostración no se envían correos' } }),
    },
  };
  W.supabase = { createClient: () => cliente };

  /* ---------- Barra de la demostración ---------- */
  function recargar(ver) {
    W.name = 'fino-demo:' + inicio;
    location.assign(location.pathname + '?ver=' + ver);
  }
  const estilo = document.createElement('style');
  estilo.textContent = `
    :root { --demo-alto: 3.5rem; }
    html { scroll-padding-top: var(--demo-alto); }
    body { padding-top: var(--demo-alto) !important; }
    #demo-barra { position: fixed; top: 0; left: 0; right: 0; z-index: 1500; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .25rem 1.25rem;
      padding: .35rem .75rem; background: #fff; color: #0F5A33; border-bottom: 2px solid #0F5A33; font-family: 'Hanken Grotesk', system-ui, sans-serif; font-size: .875rem; font-weight: 600; text-align: center; }
    #demo-barra div { display: flex; gap: .5rem; }
    #demo-barra :is(button, a) { display: inline-flex; align-items: center; min-height: 32px; padding: .2rem .9rem; border: 1px solid #0F5A33; border-radius: 6px; background: #fff; color: #0F5A33; font: inherit; text-decoration: none; white-space: pre; cursor: pointer; }
    #demo-barra button[aria-pressed="true"] { background: #E3EFE8; }
    #demo-barra a { background: #0F5A33; color: #fff; }
    #demo-barra :is(button, a):focus-visible { outline: 3px solid #0F5A33; outline-offset: 2px; }
    @media (max-width: 767px) { #demo-barra :is(button, a) { min-height: 44px; } #demo-barra .largo { display: none; } #demo-barra .corto { text-transform: capitalize; } }
    header { top: var(--demo-alto) !important; }
    #banda-red { top: calc(var(--alto-cabecera, 3.5rem) + var(--demo-alto)) !important; }
    body .mapa-completa { top: var(--demo-alto) !important;height: calc(100vh - var(--demo-alto)) !important; }
    @media (max-width: 767px) { #vista-chofer > #pestanas-chofer, #vista-cliente.menu-lateral > #pestanas-cliente { top: var(--demo-alto) !important; } }
    @media (min-width: 768px) {
      #vista-chofer > #pestanas-chofer, #vista-cliente.menu-lateral > #pestanas-cliente { top: calc(var(--cabecera) + var(--demo-alto)) !important; }
      body:has(#vista-chofer:not(.hidden), #vista-cliente.menu-lateral:not(.hidden)) #banda-red { top: var(--demo-alto) !important; }
    }
    /* lo que cobra el chofer no se enseña a un cliente */
    #vista-chofer > #barra-chofer { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }
    #vista-chofer [data-sec="pagos"], #tarjetas-chofer > :nth-child(3), #historial-extras,
    #vista-chofer table:has(#chofer-head) :is(th, td):last-child { display: none !important; }
    @media print { #demo-barra { display: none; } body { padding-top: 0 !important; } }`;
  document.head.appendChild(estilo);
  ['veh-1', 'veh-2'].forEach(v => localStorage.setItem('colorVeh:' + v, '#ECEFF1'));   // «Sedán blanco»

  function ponerBarra() {
    if (!document.body) return setTimeout(ponerBarra, 20);
    const barra = document.createElement('div');
    barra.id = 'demo-barra';
    barra.innerHTML = '<span>Demostración · todos los datos son inventados</span><div>'
      + ['empresa', 'chofer'].map(v => `<button type="button" data-ver="${v}" aria-pressed="${v === VER}" aria-label="Ver como ${v}"><span class="largo">Ver como </span><span class="corto">${v}</span></button>`).join('')
      + `<a id="demo-contacto" href="https://wa.me/584128809811?text=${encodeURIComponent('Hola, vi la demostración del panel de Fino Transportes y lo quiero para mi empresa. ¿Me pueden cotizar?')}" target="_blank" rel="noopener" aria-label="Quiero esto para mi empresa, abre WhatsApp">Quiero esto<span class="largo"> para mi empresa</span></a></div>`;
    barra.addEventListener('click', (ev) => { const v = ev.target.closest('[data-ver]')?.dataset.ver; if (v && v !== VER) recargar(v); });
    document.body.appendChild(barra);
    const medir = () => document.documentElement.style.setProperty('--demo-alto', barra.offsetHeight + 'px');
    new ResizeObserver(medir).observe(barra);
    medir();
    // ni llamadas ni WhatsApp desde la demostración, salvo el botón de contacto de la barra
    document.addEventListener('click', (ev) => {
      if (ev.target.closest?.('#demo-contacto')) return;
      if (!ev.target.closest?.('a[href^="tel:"], a[href*="wa.me"], a[href*="whatsapp.com"]')) return;
      ev.preventDefault();
      alert('En la demostración no se hacen llamadas ni se envían mensajes.');
    }, true);
  }
  ponerBarra();
})();
