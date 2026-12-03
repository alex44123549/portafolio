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
    // Solo los repositorios sin claves en su historial; el backend se agrega cuando se limpie su .env
    repositorios: [
      { nombre: 'Panel', url: 'https://github.com/Alex20613/ScannDeviceFront' },
      { nombre: 'Agente', url: 'https://github.com/Alex20613/MonitoringAgent' },
    ],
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
    repositorios: [
      { nombre: 'Backend', url: 'https://github.com/alex44123549/recetaFacilBackend' },
      { nombre: 'Sitio', url: 'https://github.com/alex44123549/recetaFacilFront' },
    ],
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
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-1-mis-recetas.png`, texto: 'Recetas guardadas en tarjetas, con sus ingredientes' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-2-busqueda-ingredientes.png`, texto: 'Nueva receta, paso 1: escoger ingredientes con sugerencias' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-5-resultados.png`, texto: 'Paso 2: recetas que coinciden con los ingredientes' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-3-detalle.png`, texto: 'Detalle de una receta antes de guardarla' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-4-colecciones.png`, texto: 'Colecciones para organizar las recetas' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-7-coleccion-abierta.png`, texto: 'Una colección abierta, con sus recetas' },
      { archivo: `${import.meta.env.BASE_URL}capturas/receta-6-graficos.png`, texto: 'Gráficos sobre las recetas guardadas' },
    ],
  },
]

// Trabajo en producción, contado como problema → solución. Sin nombres de clientes ni de empresas.
// "donde" es genérico (Experiencia empresarial), a veces con el tipo de trabajo; nunca la empresa, el producto ni el cliente.
export const produccion = [
  {
    titulo: 'Cola genérica de procesos asíncronos',
    donde: 'Experiencia empresarial',
    problema: 'Varios procesos largos (campañas de correo, SMS y WhatsApp, transmisión de planillas) no podían correr dentro de la petición del usuario, y cada uno iba a necesitar su propia cola.',
    solucion:
      'Una sola cola reutilizable: una clase base con lo común (candado por proceso, turnos entre empresas para que ninguna acapare el envío, detección de procesos interrumpidos y borrado de datos personales al terminar) y una interfaz que cada proceso implementa con lo suyo. Un proceso nuevo solo implementa esa interfaz. La procesa un job programado con cron.',
    stack: ['PHP', 'PostgreSQL', 'cron', 'POO'],
  },
  {
    titulo: 'Jobs programados con cron',
    donde: 'Experiencia empresarial',
    problema: 'Las campañas y la consulta del estado de los SMS tienen que correr solas, fuera de la petición del usuario y sin que nadie las dispare.',
    solucion:
      'Scripts de consola que el cron ejecuta cada minuto dentro del contenedor: atienden la cola, consultan al proveedor el resultado de cada envío, terminan con un código de salida claro y guardan sus fallas en su propio archivo de registro.',
    stack: ['PHP', 'cron', 'Docker', 'Linux'],
  },
  {
    titulo: 'Tareas diferidas con PHP-FPM',
    donde: 'Experiencia empresarial',
    problema: 'Al crear una campaña, el usuario no puede quedarse esperando a que se procese.',
    solucion:
      'El servidor responde de inmediato y sigue trabajando en el mismo proceso con fastcgi_finish_request, sin depender de que el navegador siga conectado y sin el límite de tiempo de PHP, teniendo en cuenta el límite propio de FPM. Si una tarea falla, se registra sin afectar la respuesta; si se pierde, la cola la marca como interrumpida en vez de enviarla tarde.',
    stack: ['PHP-FPM', 'nginx', 'PHP'],
  },
  {
    titulo: 'Registro de la aplicación (logs)',
    donde: 'Experiencia empresarial',
    problema: 'Los errores del servidor no quedaban registrados de forma ordenada, y diagnosticar una falla en producción era adivinar.',
    solucion:
      'Registro con Monolog (PSR-3) de la aplicación y de cada error 5xx, un evento por línea y sin datos personales. El registro nunca rompe una petición.',
    stack: ['PHP', 'Monolog', 'PSR-3'],
  },
  {
    titulo: 'Servicios de envío de correo, SMS y WhatsApp',
    donde: 'Experiencia empresarial',
    problema: 'Integrar tres proveedores distintos, cada uno con su API, sus límites y su forma de reportar el resultado.',
    solucion:
      'Un servicio por canal integrado con SMTP, un proveedor de SMS y la API de WhatsApp de Meta: estado de cada destinatario según lo que responde el proveedor, límite diario por cuenta, control de la longitud y el costo de cada SMS, y devolución del saldo de lo que el proveedor reporta como fallido.',
    stack: ['PHP', 'SMTP', 'API REST', 'Monolog'],
  },
  {
    titulo: 'Credenciales cifradas',
    donde: 'Experiencia empresarial',
    problema: 'Cada empresa envía correo desde su propia cuenta, así que el sistema tiene que guardar contraseñas de terceros.',
    solucion: 'Contraseñas guardadas cifradas, nunca devueltas a la pantalla, y con historial de cada cambio.',
    stack: ['PHP', 'Cifrado', 'PostgreSQL'],
  },
  {
    titulo: 'Webhook de estados de mensajes',
    donde: 'Experiencia empresarial',
    problema: 'Recibir de Meta el estado de cada mensaje (enviado, entregado, leído, fallido) en una URL pública.',
    solucion:
      'Verificación de la firma HMAC-SHA256 de cada petición, límites de tamaño y de peticiones por IP en nginx, y datos personales enmascarados en los registros.',
    stack: ['PHP', 'nginx', 'HMAC'],
  },
  {
    titulo: 'Atomicidad con transacciones',
    donde: 'Experiencia empresarial',
    problema: 'Operaciones que tocan varias tablas, como un recibo con su movimiento contable o un cambio masivo con su historial, no pueden quedar a medias.',
    solucion:
      'Cada operación va completa en una sola transacción, con su bitácora incluida: si falla un paso, no queda nada guardado.',
    stack: ['PHP', 'PostgreSQL'],
  },
  {
    titulo: 'Idempotencia en compras',
    donde: 'Experiencia empresarial',
    problema: 'Si se pierde la respuesta de una compra, el usuario vuelve a intentar y se cobra dos veces.',
    solucion:
      'El servidor rechaza la misma compra repetida en pocos segundos, y la pantalla, ante una respuesta perdida, bloquea la compra hasta confirmar en el historial si la primera quedó registrada.',
    stack: ['PHP', 'Vue 3', 'TypeScript'],
  },
  {
    titulo: 'Cambios seguros en tablas sin transacciones',
    donde: 'Experiencia empresarial',
    problema: 'Actualizar datos en tablas MyISAM, donde un UPDATE que falla a la mitad no se puede deshacer.',
    solucion:
      'Respaldo por id de cada fila antes de tocarla y simulación del cambio antes de aplicarlo, para poder volver atrás fila por fila.',
    stack: ['MySQL', 'PHP'],
  },
  {
    titulo: 'Control de acceso centralizado',
    donde: 'Experiencia empresarial',
    problema: 'Controlar el acceso a decenas de vistas de un sistema PHP sin reescribirlas ni instalar dependencias.',
    solucion:
      'Un punto único en el servidor que revisa la sesión y el permiso antes de entregar cada vista y responde 401, 403 o 404 según el caso, reutilizando las tablas de permisos existentes, con clases separadas para la sesión, el permiso y la entrega, y sesión que vence por inactividad.',
    stack: ['PHP', 'POO', 'Sesiones'],
  },
  {
    titulo: 'Recuperación de contraseña',
    donde: 'Experiencia empresarial',
    problema: 'Que los usuarios pudieran recuperar su clave sin pedírsela a soporte.',
    solucion: 'Recuperación por correo con un enlace de un solo uso.',
    stack: ['PHP', 'Vue 3', 'SMTP'],
  },
  {
    titulo: 'Migración de un sistema heredado',
    donde: 'Experiencia empresarial',
    problema: 'Pasar una aplicación monolítica en PHP y jQuery a una arquitectura separada de API y SPA, sin perder reglas de negocio que solo estaban en el código antiguo.',
    solucion:
      'Extraje las reglas leyendo el código heredado y las pasé a módulos TypeScript independientes de la interfaz. Frontend en Vue 3 (Composition API, Pinia) sobre una API REST en PHP Slim; catálogos parametrizados desde la base de datos en lugar de escritos en el código, y el esquema existente conservado para no romper la integración.',
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'PHP Slim'],
  },
  {
    titulo: 'De una estructura fija a una configurable',
    donde: 'Experiencia empresarial',
    problema: 'La jerarquía de un plan estaba escrita en el código; cambiarla exigía programar.',
    solucion:
      'La convertí en un árbol de niveles configurable, con un flujo de solicitud y aprobación, fichas en PDF y comparación automática de los valores de cada proyecto (XML) contra el plan.',
    stack: ['PHP', 'MySQL', 'pdfmake', 'XML'],
  },
  {
    titulo: 'Módulos de gestión de salud',
    donde: 'Experiencia empresarial',
    problema: 'La IPS necesitaba registrar la historia clínica odontológica e identificar las muestras del laboratorio.',
    solucion:
      'Historia clínica odontológica con odontograma, y stickers de laboratorio generados en PDF para impresoras de etiquetas.',
    stack: ['PHP', 'MySQL', 'jsPDF'],
  },
  {
    titulo: 'Agenda de citas en MVC',
    donde: 'Experiencia empresarial',
    problema: 'La agenda y la consulta de citas estaban mezcladas en archivos sin estructura y no se veían bien en celular.',
    solucion: 'Las migré a una arquitectura MVC, adaptables a celular, con exportación a Excel y PDF.',
    stack: ['PHP', 'MySQL', 'MVC'],
  },
  {
    titulo: 'Pedidos de meseros integrados con la caja',
    donde: 'Experiencia empresarial',
    problema: 'Los meseros necesitaban tomar pedidos por mesa que llegaran a la caja del restaurante.',
    solucion: 'App de pedidos integrada con la API de la caja, con filtro por empresa.',
    stack: ['PHP', 'MySQL', 'API REST'],
  },
  {
    titulo: 'Monitoreo automatizado',
    donde: 'Experiencia empresarial · gateway de pagos',
    problema: 'Revisar a mano servidores y alarmas retrasaba la respuesta ante incidentes.',
    solucion: 'Automaticé con Playwright la revisión de los tableros de Grafana, simulando la navegación de una persona, con tareas programadas en Node.js desplegadas en una máquina virtual de Google Cloud.',
    stack: ['Node.js', 'Playwright', 'Grafana', 'Google Cloud'],
  },
  {
    titulo: 'Soporte a una pasarela de pagos',
    donde: 'Experiencia empresarial · gateway de pagos',
    problema: 'Una pasarela con arquitectura de microservicios, donde una caída o una base de datos lenta afecta el servicio.',
    solucion:
      'Monitoreé servidores, bases de datos y alarmas, gestioné los incidentes por tickets, correo y WhatsApp, envié reportes cada hora y me coordiné con otros equipos en despliegues y llamadas.',
    stack: ['Dynatrace', 'Grafana'],
  },
  {
    titulo: 'Clasificación de eventos de dispositivos',
    donde: 'Experiencia empresarial · desarrollo',
    problema: 'Los eventos de los equipos monitoreados llegaban sin distinguir su gravedad.',
    solucion:
      'Otro desarrollador hacía la captura; yo programé, dentro de la plataforma, las reglas que los filtraban y los clasificaban como información, advertencia o error.',
    stack: ['Java'],
  },
  {
    titulo: 'Una fórmula sin especificación',
    donde: 'Experiencia empresarial · desarrollo',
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
      'Instalé ComfyUI en mi equipo y lo configuré con varios modelos de imagen. También dejé montados flujos para video, aunque casi no los he usado.',
    stack: ['ComfyUI'],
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
  { grupo: 'Automatización y trabajo en equipo', items: ['Playwright', 'Git y GitHub', 'Pull requests y revisión de código'] },
  { grupo: 'IA en local', items: ['ComfyUI', 'LibreChat', 'Qwen 8B'] },
  {
    grupo: 'Frontend: componentes, estado y consumo de APIs',
    items: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'Pinia', 'Bootstrap', 'Material UI'],
  },
]
