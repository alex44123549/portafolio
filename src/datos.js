// Todo el texto de la página vive aquí: para cambiar un dato no hay que tocar los componentes.

export const perfil = {
  nombre: 'Jasson Oviedo',
  cargo: 'desarrollador de software',
  ciudad: 'Cali, Colombia',
  stackCorto: 'php · node.js · mysql · redis',
  resumen:
    'Mi fuerte es el backend: levanto aplicaciones desde cero, desde el requerimiento hasta producción. Diseño el modelo de datos y la API, escribo las reglas de negocio y armo lo que corre en segundo plano (colas, jobs, integraciones y tiempo real), con registros que permiten saber qué pasó cuando algo falla. También desarrollo el frontend que consume esas APIs con Vue 3 y React, apoyado en librerías de componentes como Bootstrap y Material UI.',
  // Del requerimiento a producción: el orden en que trabajo (se muestra como una secuencia).
  proceso: ['requerimiento', 'reglas de negocio', 'modelo de datos', 'API', 'jobs y colas', 'pruebas', 'producción'],
  linkedin: 'https://www.linkedin.com/in/alexander-oviedo-1a5bb4165',
  // Cuando pongas el PDF en public/hoja-de-vida.pdf, cambia null por '/hoja-de-vida.pdf'.
  // Con null el botón no se muestra, para no publicar un enlace roto.
  hojaDeVida: null,
}

export const proyectos = [
  {
    id: 'monitor-red',
    nombre: 'Monitor de red',
    queHace: 'Inventario automático de los equipos de una red: detecta equipos nuevos y desconectados y avisa en tiempo real.',
    stack: ['Node.js', 'Express', 'C++', 'Redis', 'MySQL'],
    estado: { texto: 'estable', tipo: 'ok' },
    demo: null,
    piezas: [
      { nombre: 'Agente en cada equipo', tecnologia: 'C++ · Crow · PowerShell' },
      { nombre: 'Backend', tecnologia: 'Node.js · Express · Prisma · Redis Streams · bullmq' },
      { nombre: 'Panel', tecnologia: 'React · Material UI · plantilla Mantis' },
    ],
    detalles: [
      'Levantado desde cero: definí qué debía detectar y avisar, y lo dividí en tres piezas que se comunican por HTTP y WebSocket.',
      'Agente en C++ que expone por HTTP el hardware, el sistema operativo, la red, el usuario conectado, el software instalado, las actualizaciones y el antivirus de cada equipo Windows.',
      'Jobs programados (de 5 a 20 minutos) que escanean la red con nmap, comparan el resultado con el escaneo anterior guardado en Redis y registran los cambios en MySQL (Prisma, 12 migraciones).',
      'El diseño visual del panel parte de la plantilla Mantis; mi trabajo fue adaptarla, conectar los datos y escribir la lógica.',
      'Si el servidor se reinicia, lee el estado guardado y vuelve a encender el job solo.',
      'Avisos por Redis Streams y WebSocket, además de ntfy.sh y correo; auditoría de cada ejecución y logs con pino.',
    ],
    // Tomadas del panel real con un servidor de demostración (datos inventados)
    capturas: [
      { archivo: `${import.meta.env.BASE_URL}capturas/1-monitoreo.png`, texto: 'Monitoreo: estado del escaneo automático y equipos detectados' },
      { archivo: `${import.meta.env.BASE_URL}capturas/6-dispositivos-escaneados.png`, texto: 'Dispositivos escaneados y estado de su agente' },
      { archivo: `${import.meta.env.BASE_URL}capturas/2-aviso-tiempo-real.png`, texto: 'Aviso en tiempo real de un equipo nuevo' },
      { archivo: `${import.meta.env.BASE_URL}capturas/3-detalle-equipo.png`, texto: 'Detalle de un equipo, con lo que reporta su agente' },
    ],
  },
  {
    id: 'mi-clima-hoy',
    nombre: 'Mi Clima Hoy',
    queHace: 'Clima según la ubicación y alertas oficiales de cada país.',
    stack: ['Next.js', 'React', 'RSS/XML'],
    estado: { texto: 'publicado', tipo: 'ok' },
    demo: 'https://miclima-hoy.netlify.app',
    piezas: [
      { nombre: 'Backend propio', tecnologia: 'Next.js (rutas de API) · rss-parser' },
      { nombre: 'Sitio', tecnologia: 'React' },
    ],
    detalles: [
      'Backend propio en Next.js entre el sitio y las fuentes externas: consulta la API del clima y lee las alertas oficiales de entidades gubernamentales, publicadas en RSS/XML.',
      'Muestra temperatura, radiación UV, calidad del aire, precipitación y velocidad del viento según la ubicación del usuario.',
    ],
  },
  {
    id: 'receta-facil',
    nombre: 'Receta Fácil',
    queHace:
      'Repositorio de recetas: cuentas, búsqueda por ingredientes en un catálogo, recetas guardadas y colecciones.',
    stack: ['PHP', 'Slim', 'React', 'MySQL', 'Redis', 'Docker'],
    estado: { texto: 'MVP', tipo: 'ok' },
    demo: null,
    piezas: [
      { nombre: 'Backend', tecnologia: 'PHP · Slim · RedBeanPHP · MySQL · Redis' },
      { nombre: 'Sitio', tecnologia: 'React · Material UI' },
    ],
    detalles: [
      'Sesión con un token aleatorio en Redis que vence en una hora; cerrar sesión lo borra y deja de servir al instante (a diferencia del JWT del diseño original, se puede revocar).',
      'Verificación de cuenta y recuperación de clave con un código temporal en Redis, enviado por correo.',
      'Las recetas y colecciones toman el dueño de la sesión, nunca de un id que mande el navegador.',
      'Búsqueda por ingredientes sobre el catálogo con JSON_TABLE de MySQL 8.',
      'Backend reescrito a rutas, controladores y modelos; ambiente local con Docker (nginx, PHP-FPM, MySQL, Redis).',
    ],
    // Tomadas del sitio corriendo en local con un usuario y recetas de prueba
    capturas: [
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-1-mis-recetas.png`, texto: 'Recetas guardadas, con sus ingredientes y pasos' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-2-busqueda-ingredientes.png`, texto: 'Búsqueda de recetas por ingredientes' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-3-detalle.png`, texto: 'Detalle de una receta antes de guardarla' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-4-colecciones.png`, texto: 'Colecciones para organizar las recetas' },
    ],
  },
]

// Trabajo en producción, contado como problema → solución. Sin nombres de clientes; de los empleos anteriores sí se nombra la empresa.
// "donde" dice la empresa en la que trabajé el caso, no el producto ni el cliente.
export const produccion = [
  {
    titulo: 'Servicios de mensajería reutilizables',
    donde: 'Alta Ingeniería',
    problema: 'Varios módulos necesitaban enviar correo, SMS y WhatsApp, cada canal con su proveedor y sus límites, sin bloquear la pantalla.',
    solucion:
      'Un servicio por canal que todos los módulos usan igual: cada envío entra en una cola que procesa un job programado, se guarda el estado de cada destinatario, cada cuenta tiene un límite diario, se devuelve el saldo de lo que el proveedor reporta como fallido y las credenciales se guardan cifradas. Integrado con SMTP, la API de WhatsApp de Meta y un proveedor de SMS.',
    stack: ['PHP', 'PostgreSQL', 'cron', 'Monolog'],
  },
  {
    titulo: 'Integración con APIs externas y webhooks',
    donde: 'Alta Ingeniería',
    problema: 'Conectar cuentas con Meta y recibir en una URL pública el estado de cada mensaje (enviado, entregado, leído, fallido).',
    solucion:
      'Conexión de cuentas en la que el token nunca llega al navegador; verificación de la firma HMAC-SHA256 de cada aviso, límites de tamaño y de peticiones por IP en nginx, y datos personales enmascarados en los registros.',
    stack: ['PHP', 'nginx', 'HMAC', 'OAuth'],
  },
  {
    titulo: 'Consistencia de datos: transacciones e idempotencia',
    donde: 'Alta Ingeniería',
    problema: 'Operaciones que tocan varias tablas (un recibo con su movimiento contable, un cambio masivo con su historial) no pueden quedar a medias, y una respuesta perdida no puede producir un cobro doble.',
    solucion:
      'Cada operación va completa en una sola transacción, con su bitácora incluida: si falla un paso no queda nada guardado. Las compras repetidas se rechazan y, si se pierde la respuesta, se consulta si la primera quedó registrada. En bases sin transacciones, respaldo de cada fila y simulación del cambio antes de aplicarlo.',
    stack: ['PHP', 'PostgreSQL', 'MySQL', 'PHPUnit'],
  },
  {
    titulo: 'Seguridad y control de acceso',
    donde: 'Alta Ingeniería',
    problema: 'Controlar el acceso a decenas de vistas de un sistema PHP sin reescribirlas, y que los usuarios recuperaran su clave sin soporte.',
    solucion:
      'Un punto único en el servidor que revisa la sesión y el permiso antes de entregar cada vista y responde 401, 403 o 404 según el caso, reutilizando las tablas de permisos existentes y con sesión que vence por inactividad. Recuperación de contraseña con un enlace de un solo uso.',
    stack: ['PHP', 'POO', 'Sesiones'],
  },
  {
    titulo: 'Migración de un sistema heredado',
    donde: 'Alta Ingeniería',
    problema: 'Pasar una plataforma de afiliación y pago de seguridad social de un sistema PHP antiguo a una arquitectura nueva sin perder reglas que solo estaban en el código viejo.',
    solucion:
      'Levanté las reglas de negocio del sistema anterior, las separé en módulos con pruebas unitarias y las conecté a la API existente, conservando los nombres de tablas y campos para no romper la integración.',
    stack: ['PHP', 'Vue 3', 'TypeScript', 'Vitest', 'PHPUnit'],
  },
  {
    titulo: 'De una estructura fija a una configurable',
    donde: 'Alta Ingeniería',
    problema: 'La jerarquía de un plan estaba escrita en el código; cambiarla exigía programar.',
    solucion:
      'La convertí en un árbol de niveles configurable, con un flujo de solicitud y aprobación, fichas en PDF y comparación automática de los valores de cada proyecto (XML) contra el plan.',
    stack: ['PHP', 'MySQL', 'pdfmake', 'XML'],
  },
  {
    titulo: 'Módulos de gestión de salud',
    donde: 'Alta Ingeniería',
    problema: 'La IPS necesitaba registrar la historia clínica odontológica e identificar las muestras del laboratorio.',
    solucion:
      'Historia clínica odontológica con odontograma, y stickers de laboratorio generados en PDF para impresoras de etiquetas.',
    stack: ['PHP', 'MySQL', 'jsPDF'],
  },
  {
    titulo: 'Agenda de citas en MVC',
    donde: 'Alta Ingeniería',
    problema: 'La agenda y la consulta de citas estaban mezcladas en archivos sin estructura y no se veían bien en celular.',
    solucion: 'Las migré a una arquitectura MVC, adaptables a celular, con exportación a Excel y PDF.',
    stack: ['PHP', 'MySQL', 'MVC'],
  },
  {
    titulo: 'Pedidos de meseros integrados con la caja',
    donde: 'Alta Ingeniería',
    problema: 'Los meseros necesitaban tomar pedidos por mesa que llegaran a la caja del restaurante.',
    solucion: 'App de pedidos integrada con la API de la caja, con filtro por empresa.',
    stack: ['PHP', 'MySQL', 'API REST'],
  },
  {
    titulo: 'Monitoreo automatizado',
    donde: 'Infodec · gateway de pagos',
    problema: 'Revisar a mano servidores y alarmas retrasaba la respuesta ante incidentes.',
    solucion: 'Automaticé con Playwright la revisión de los tableros de Grafana, simulando la navegación de una persona, con tareas programadas en Node.js desplegadas en una máquina virtual de Google Cloud.',
    stack: ['Node.js', 'Playwright', 'Grafana', 'Google Cloud'],
  },
  {
    titulo: 'Soporte a una pasarela de pagos',
    donde: 'Infodec · gateway de pagos',
    problema: 'Una pasarela con arquitectura de microservicios, donde una caída o una base de datos lenta afecta el servicio.',
    solucion:
      'Monitoreé servidores, bases de datos y alarmas, gestioné los incidentes por tickets, correo y WhatsApp, envié reportes cada hora y me coordiné con otros equipos en despliegues y llamadas.',
    stack: ['Dynatrace', 'Grafana'],
  },
  {
    titulo: 'Clasificación de eventos de dispositivos',
    donde: 'Ip Total · desarrollo',
    problema: 'Los eventos de los equipos monitoreados llegaban sin distinguir su gravedad.',
    solucion:
      'Otro desarrollador hacía la captura; yo programé, dentro de la plataforma, las reglas que los filtraban y los clasificaban como información, advertencia o error.',
    stack: ['Java'],
  },
  {
    titulo: 'Una fórmula sin especificación',
    donde: 'Ip Total · desarrollo',
    problema: 'Había que programar un cálculo sobre ciertos OID de los dispositivos, que solo se mostró en una reunión.',
    solucion: 'Deduje la lógica a partir de la demostración y la convertí en código dentro de la plataforma.',
    stack: ['Java', 'OID'],
  },
]

// Cosas que levanté por mi cuenta para aprender. Contadas tal como fueron.
export const laboratorio = [
  {
    titulo: 'Generación de imágenes con IA en local',
    descripcion:
      'Instalé ComfyUI en mi equipo y lo configuré con varios modelos de imagen, como Pony y Anima. También dejé montados flujos para video, aunque casi no los he usado.',
    stack: ['ComfyUI', 'Pony', 'Anima'],
  },
  {
    titulo: 'Chat con un modelo de lenguaje propio',
    descripcion: 'Levanté LibreChat conectado a Qwen 8B corriendo en local, sin depender de un servicio en la nube.',
    stack: ['LibreChat', 'Qwen 8B'],
  },
]

export const habilidades = [
  { grupo: 'Backend', items: ['PHP (Slim)', 'Node.js', 'Express', 'Next.js (API)', 'C++ (Crow)', 'MVC'] },
  { grupo: 'Procesos en segundo plano', items: ['Colas', 'Jobs con cron', 'bullmq', 'Redis Streams', 'Webhooks'] },
  { grupo: 'Bases de datos', items: ['MySQL', 'PostgreSQL', 'Prisma', 'Redis', 'Transacciones', 'Migraciones'] },
  { grupo: 'Integraciones', items: ['APIs REST', 'WhatsApp Business (Meta)', 'SMS', 'WebSocket / Socket.IO', 'RSS/XML', 'nmap'] },
  { grupo: 'Reportes y documentos', items: ['PDF con pdfmake y jsPDF', 'Exportación a Excel', 'Etiquetas para impresora'] },
  { grupo: 'Infraestructura y diagnóstico', items: ['Docker', 'nginx', 'Linux / WSL', 'Monolog', 'pino', 'Dynatrace', 'Grafana'] },
  { grupo: 'Pruebas y trabajo en equipo', items: ['Vitest', 'PHPUnit', 'Playwright', 'Git y GitHub', 'Pull requests y revisión de código'] },
  { grupo: 'IA en local', items: ['ComfyUI', 'LibreChat', 'Qwen 8B'] },
  {
    grupo: 'Frontend: componentes, estado y consumo de APIs',
    items: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'Pinia', 'Bootstrap', 'Material UI'],
  },
]
