// Marketing copy for each app. Version, platforms and download links come from
// catalogo.json (see src/lib/catalog.ts); this file holds only what a person writes.

export type CategoryId = 'creadores' | 'utilidades' | 'vida-diaria' | 'musica-video';

export interface Benefit {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface AppCopy {
  id: string;
  category: CategoryId;
  headline: string;
  lead: string;
  problem: string;
  solution: string;
  benefits: Benefit[];
  features: string[];
  audience: string[];
  faq: Faq[];
  seoDescription: string;
  keywords: string[];
  featured?: boolean;
  advanced?: boolean;
  note?: string;
}

export const categories: Record<CategoryId, { name: string; blurb: string }> = {
  creadores: { name: 'Creadores', blurb: 'Grabá, editá y publicá desde el teléfono.' },
  utilidades: { name: 'Utilidades', blurb: 'Herramientas que resuelven una tarea y se van.' },
  'vida-diaria': { name: 'Vida diaria', blurb: 'Hábitos, rachas y los resultados de cada fecha.' },
  'musica-video': { name: 'Música y video', blurb: 'Para usuarios que quieren control total.' },
};

export const appCopy: AppCopy[] = [
  {
    id: 'edition',
    category: 'creadores',
    featured: true,
    headline: 'Tu video listo para YouTube, sin tocar la computadora.',
    lead: 'Un editor con línea de tiempo profesional pensado para creadores que publican desde el teléfono: cortás, corregís color, sumás texto y lo subís a YouTube desde la misma app.',
    problem: 'Editar un video bien en el celular suele significar marcas de agua, suscripciones o pasar todo a la computadora.',
    solution: 'Grabás, editás y subís a YouTube desde el teléfono. Sin marca de agua, sin suscripción.',
    benefits: [
      { title: 'Quita los silencios solo', text: 'Detecta las pausas y las corta por vos. Un video de 10 minutos queda ágil en segundos.' },
      { title: 'Color parejo en todo el video', text: 'Corrección clip por clip para que las tomas de distintos momentos combinen.' },
      { title: '«Mi marca»', text: 'Tu biblioteca de intros, cierres, logos y stickers, lista para reutilizar en cada video.' },
      { title: 'De 480p a 4K', text: 'Exportá de 24 a 60 fps en 7 formatos: Shorts 9:16, 16:9, 1:1 y más. Agrega #Shorts automáticamente.' },
    ],
    features: [
      'Línea de tiempo con fotogramas clave',
      'Pantalla verde',
      '15 estilos de texto de YouTube',
      'Transiciones',
      'Música de fondo desde tu OneDrive',
      'Subida directa a YouTube',
      'Ideas de proyectos a partir de tus salidas y viajes',
      'Guía de 9 pasos de edición profesional',
    ],
    audience: ['Creadores de Shorts y YouTube', 'Emprendedores que muestran su trabajo', 'Quien quiere editar sin computadora'],
    faq: [
      { q: '¿Deja marca de agua?', a: 'No. El video sale limpio, con tu marca si la agregás desde «Mi marca».' },
      { q: '¿Puedo hacer Shorts?', a: 'Sí. Elegís el formato 9:16 y la app agrega #Shorts al subirlo.' },
      { q: '¿Necesito una computadora?', a: 'No. Grabás, editás y subís todo desde el teléfono.' },
    ],
    seoDescription: 'Editor de video para Android sin marca de agua: quita silencios, corrige color, exporta en 4K y sube a YouTube y Shorts desde el teléfono.',
    keywords: ['editor de video sin marca de agua', 'quitar silencios video', 'editar shorts en el celular', 'editor de video android'],
  },
  {
    id: 'pdf',
    category: 'utilidades',
    featured: true,
    headline: 'Todo lo que hacés con un PDF, sin subirlo a internet.',
    lead: 'Unir, dividir, comprimir, firmar y escanear documentos directamente en tu teléfono. Tus archivos nunca salen del dispositivo.',
    problem: 'Las webs de PDF gratis te piden subir tus documentos: contratos, DNI, recibos. Una vez subidos, ya no sabés dónde terminan.',
    solution: 'Campesino PDF hace todo dentro de tu teléfono. El documento nunca se sube a ningún lado.',
    benefits: [
      { title: 'Privado de verdad', text: 'Todo el trabajo ocurre en el teléfono. Ningún documento viaja a un servidor.' },
      { title: 'Funciona sin señal', text: 'En el colectivo, en el campo o en una oficina sin Wi-Fi: igual que con conexión.' },
      { title: 'Escáner y OCR', text: 'Fotografiá un papel y convertilo en un PDF con texto que se puede buscar y copiar.' },
      { title: 'Firmá en el celular', text: 'Agregá tu firma a un contrato o formulario en segundos, sin imprimir nada.' },
    ],
    features: [
      'Unir y dividir PDF',
      'Comprimir',
      'Convertir PDF a imagen y de imagen a PDF',
      'Firmar',
      'Proteger con contraseña',
      'Marca de agua',
      'Reconocimiento de texto (OCR)',
      'Escáner con la cámara',
    ],
    audience: ['Estudiantes', 'Oficinas y trámites', 'Profesionales que manejan documentos sensibles'],
    faq: [
      { q: '¿Mis documentos se suben a algún lado?', a: 'No. La app procesa todo en el teléfono, incluso el reconocimiento de texto.' },
      { q: '¿Funciona sin internet?', a: 'Sí, todas las herramientas funcionan sin conexión.' },
      { q: '¿Puedo firmar un PDF?', a: 'Sí. Agregás tu firma al documento desde el teléfono, sin imprimir nada.' },
    ],
    seoDescription: 'Unir, dividir, comprimir, firmar y escanear PDF en Android sin subir tus archivos a internet. Funciona sin conexión, con OCR incluido.',
    keywords: ['unir pdf sin subirlo', 'firmar pdf en el celular', 'comprimir pdf sin internet', 'escaner pdf android'],
  },
  {
    id: 'countup',
    category: 'vida-diaria',
    featured: true,
    headline: 'Cada día cuenta. Miralo crecer.',
    lead: 'Contá los días desde lo que te importa: sin fumar, sobrio, entrenando, en pareja. Tu racha en grande, en el inicio del teléfono o en la TV.',
    problem: 'Los hábitos se sostienen cuando ves el progreso. Una nota en el calendario no te lo muestra.',
    solution: 'Un contador grande, en tu pantalla de inicio, que te muestra cada día ganado.',
    benefits: [
      { title: 'Tu racha siempre a la vista', text: 'Un widget en la pantalla de inicio te recuerda cuánto llevás cada vez que desbloqueás el teléfono.' },
      { title: 'Historial honesto', text: 'Si reiniciás, queda registrado por año: ves tu camino completo, no solo el último intento.' },
      { title: 'Tu propio mensaje', text: 'Escribí la frase que te motiva y aparece junto al contador.' },
      { title: 'También en la TV', text: 'Proyectá tu logro en grande en Android TV.' },
    ],
    features: ['Widget de pantalla de inicio', 'Historial de reinicios por año', 'Mensaje personalizado', 'Versión para Android TV', 'Disponible en Google Play'],
    audience: ['Personas dejando de fumar o de beber', 'Quien arma un hábito nuevo', 'Parejas que cuentan sus días juntos'],
    faq: [
      { q: '¿Está en Google Play?', a: 'Sí. Podés instalarla desde Google Play o bajar el APK desde acá.' },
      { q: '¿Tiene publicidad?', a: 'Es gratis con anuncios, y una compra única los quita para siempre.' },
    ],
    seoDescription: 'Contador de días para Android con widget: días sin fumar, sobrio, en pareja o entrenando. Historial de rachas y versión para Android TV.',
    keywords: ['contador de días sin fumar', 'contador de días sobrio', 'app contador de días', 'widget contador de días'],
  },
  {
    id: 'sports',
    category: 'vida-diaria',
    featured: true,
    headline: 'Todos los resultados, al instante. En tu TV y en tu bolsillo.',
    lead: 'Resultados en vivo de 12 torneos, actualizados cada 30 segundos, con un diseño hecho para manejar con el control remoto.',
    problem: 'Saber cómo van varios partidos a la vez es saltar entre apps llenas de publicidad, y casi ninguna está pensada para la TV.',
    solution: 'Doce torneos en vivo en una sola app, con un diseño pensado para la TV.',
    benefits: [
      { title: '12 torneos en un lugar', text: 'Liga Profesional, Primera Nacional, Copa Argentina, Libertadores, Sudamericana, Champions, LaLiga, MLS, Copa América, Eliminatorias, Mundial y Mundial de Clubes.' },
      { title: 'En vivo sin parpadeo', text: 'Los marcadores se actualizan cada 30 segundos sin recargar la pantalla.' },
      { title: 'Hecha para la TV', text: 'Diseño propio para Android TV: se navega cómodo con el control remoto desde el sillón.' },
    ],
    features: ['Marcadores en vivo', 'Fixture por fecha', 'Horarios en tu zona', 'Teléfono, tablet y Android TV'],
    audience: ['Hinchas del fútbol argentino y sudamericano', 'Quien sigue varias ligas', 'Usuarios de Android TV'],
    faq: [
      { q: '¿Sirve para ver los partidos?', a: 'No: es una app de resultados. Muestra marcadores, goles y horarios en vivo; no transmite video.' },
      { q: '¿Qué torneos sigue?', a: 'Doce, desde la Liga Profesional y la Copa Argentina hasta la Champions y el Mundial.' },
    ],
    seoDescription: 'Resultados de fútbol en vivo para Android y Android TV: Liga Profesional, Libertadores, Champions y 9 torneos más, actualizados cada 30 segundos.',
    keywords: ['resultados de fútbol en vivo android tv', 'liga profesional en vivo', 'app resultados libertadores'],
  },
  {
    id: 'speed',
    category: 'utilidades',
    featured: true,
    headline: '¿Te llega lo que pagás? Medilo en 30 segundos.',
    lead: 'Un test de velocidad completo para el teléfono y para la TV, con historial para comparar redes y horarios.',
    problem: 'Cuando el streaming se corta, la duda es siempre la misma: ¿es el Wi-Fi, el proveedor o el televisor? En Android TV casi no hay con qué medirlo.',
    solution: 'Medí el teléfono y la TV con la misma app, y compará redes y horarios con tu historial.',
    benefits: [
      { title: 'Medición completa', text: 'Ping, jitter, descarga y subida en una sola prueba.' },
      { title: 'Corre en tu TV', text: 'Medí la conexión real del televisor, donde se ven las series, no la del teléfono.' },
      { title: 'Historial por red', text: 'Compará tus redes Wi-Fi y horarios para encontrar dónde y cuándo falla.' },
      { title: 'Diagnóstico de Wi-Fi', text: 'Muestra el canal de tu red, detecta congestión y avisa si tenés una VPN activa.' },
    ],
    features: ['Ping, jitter, descarga y subida', 'Historial de pruebas', 'Canal Wi-Fi y congestión', 'Detección de VPN', 'Versión para Android TV', 'En español e inglés'],
    audience: ['Usuarios de fibra y cable', 'Quien usa Android TV o TV box', 'Quien quiere reclamarle al proveedor con datos'],
    faq: [
      { q: '¿Funciona en Android TV?', a: 'Sí, tiene una interfaz propia para el control remoto.' },
      { q: '¿Guarda mis resultados?', a: 'Sí, en el dispositivo, para que compares redes y horarios.' },
    ],
    seoDescription: 'Test de velocidad para Android y Android TV: ping, jitter, descarga y subida, historial por red Wi-Fi y diagnóstico de congestión.',
    keywords: ['test de velocidad android tv', 'medir velocidad internet tv', 'speed test android'],
  },
  {
    id: 'video',
    category: 'creadores',
    headline: 'Grabá con las manos ocupadas.',
    lead: 'Iniciá y detené la grabación con la voz, los botones de volumen o el auricular, con la pantalla apagada para ahorrar batería.',
    problem: 'Cocinando, entrenando o mostrando un trabajo manual, no tenés una mano libre para tocar la pantalla.',
    solution: 'Arrancás y parás la grabación con la voz, el volumen o el auricular. Las manos siguen en lo tuyo.',
    benefits: [
      { title: 'Control sin tocar la pantalla', text: 'Voz, botones de volumen o el botón del auricular: elegí el que te quede cómodo.' },
      { title: 'Pantalla en negro', text: 'La pantalla apagada ahorra batería en grabaciones largas.' },
      { title: 'Directo a tu galería', text: 'Los videos quedan en tu teléfono, listos para editar en Campesino Edition.' },
    ],
    features: ['Control por voz', 'Botones de volumen', 'Botón del auricular', 'Pantalla en negro durante la grabación'],
    audience: ['Cocineros y tutoriales', 'Deportistas', 'Oficios y trabajos manuales'],
    faq: [
      { q: '¿Para qué sirve la pantalla en negro?', a: 'Ahorra batería en grabaciones largas. Usala siempre con el consentimiento de quienes aparecen en el video.' },
    ],
    seoDescription: 'Grabá video en Android con la voz, los botones de volumen o el auricular. Ideal para tutoriales, cocina y deporte con las manos ocupadas.',
    keywords: ['grabar video manos libres android', 'grabar con botones de volumen'],
    note: 'Grabá siempre con el consentimiento de quienes aparecen en el video.',
  },
  {
    id: 'file',
    category: 'utilidades',
    headline: 'Tus archivos, en orden, en el teléfono y en la TV.',
    lead: 'Un gestor de archivos con diseño Material que abre comprimidos y se conecta a tus servidores y a la red de tu casa.',
    problem: 'El explorador que trae el teléfono se queda corto apenas querés abrir un ZIP o copiar algo desde la computadora.',
    solution: 'Un explorador completo: comprimidos, red de tu casa y servidores, en el teléfono y en la TV.',
    benefits: [
      { title: 'Red de tu casa', text: 'Conectate por SMB, FTP, SFTP y WebDAV a la computadora, el NAS o un servidor.' },
      { title: 'Comprimidos', text: 'Abrí y creá archivos comprimidos sin otra app.' },
      { title: 'Para usuarios avanzados', text: 'Acceso root opcional para llegar a todo el sistema de archivos.' },
    ],
    features: ['SMB, FTP, SFTP y WebDAV', 'Archivos comprimidos', 'Acceso root', 'Modo oscuro', 'Versión para Android TV'],
    audience: ['Quien mueve archivos entre equipos', 'Usuarios de Android TV', 'Usuarios avanzados'],
    faq: [
      { q: '¿Es de código abierto?', a: 'Sí. Está basada en Material Files y se distribuye bajo GPLv3.' },
    ],
    seoDescription: 'Gestor de archivos para Android y Android TV con SMB, FTP, SFTP, WebDAV y archivos comprimidos. Código abierto, diseño Material.',
    keywords: ['gestor de archivos android tv', 'explorador smb android'],
  },
  {
    id: 'music',
    category: 'musica-video',
    advanced: true,
    headline: 'Tu biblioteca de música, en una nube que es tuya.',
    lead: 'Respaldá tus favoritos y listas en tu propio OneDrive, ordenados por género, y escuchalos en el teléfono, la TV y el auto.',
    problem: 'Tu música vive en servicios que pueden cambiar las reglas. Tu respaldo debería estar en tu nube.',
    solution: 'Tu música respaldada en tu propio OneDrive, lista para el teléfono, la TV y el auto.',
    benefits: [
      { title: 'En tu OneDrive', text: 'Los archivos quedan en tu cuenta, organizados por género, sin duplicados.' },
      { title: 'Teléfono, TV y auto', text: 'Reproducción en Android TV y en Android Auto.' },
      { title: 'Sin conexión', text: 'Hasta 100 temas disponibles sin señal.' },
    ],
    features: ['Respaldo en OneDrive', 'Sin duplicados', 'Playlists propias', 'Ranking de lo más escuchado', 'Listas .m3u8 para VLC o Poweramp', 'Android Auto'],
    audience: ['Usuarios avanzados que quieren su propio respaldo'],
    faq: [{ q: '¿Dónde quedan mis archivos?', a: 'En tu propio OneDrive. Campesino no guarda nada.' }],
    seoDescription: 'Respaldo personal de tu música en tu OneDrive con reproducción en Android, Android TV y Android Auto.',
    keywords: ['respaldo de música onedrive'],
    note: 'Usala solo para respaldar contenido que tenés derecho a copiar.',
  },
  {
    id: 'tube',
    category: 'musica-video',
    advanced: true,
    headline: 'Videos sin interrupciones.',
    lead: 'Un reproductor de código abierto con reproducción en segundo plano, para teléfono, TV y auto.',
    problem: 'Escuchar una charla con la pantalla apagada no debería ser un lujo.',
    solution: 'Reproducción en segundo plano, en el teléfono, la TV y el auto.',
    benefits: [
      { title: 'Segundo plano', text: 'Seguí escuchando con la pantalla apagada o en otra app.' },
      { title: 'En todas tus pantallas', text: 'Teléfono, Android TV y Android Auto.' },
    ],
    features: ['Reproducción en segundo plano', 'Android TV', 'Android Auto', 'Código abierto (GPLv3)'],
    audience: ['Usuarios avanzados de Android'],
    faq: [{ q: '¿Es de código abierto?', a: 'Sí. Está basada en un proyecto libre y se distribuye bajo GPLv3.' }],
    seoDescription: 'Reproductor de video de código abierto con reproducción en segundo plano para Android, Android TV y Android Auto.',
    keywords: [],
  },
  {
    id: 'torrent',
    category: 'utilidades',
    advanced: true,
    headline: 'Descargas seguras, sin vueltas.',
    lead: 'Un cliente torrent que busca en Internet Archive y te avisa cuando un archivo puede ser peligroso.',
    problem: 'Un archivo descargado puede traer un programa malicioso escondido.',
    solution: 'Un cliente que te marca los archivos peligrosos y los revisa con VirusTotal antes de abrirlos.',
    benefits: [
      { title: 'Contenido libre', text: 'Buscador integrado en Internet Archive: películas clásicas, libros, música y software libres.' },
      { title: 'Protección incluida', text: 'Marca en rojo los archivos que pueden ejecutar programas y los revisa con VirusTotal.' },
    ],
    features: ['Buscador de Internet Archive', 'Alerta de archivos ejecutables', 'Revisión con VirusTotal', 'Indexadores propios'],
    audience: ['Usuarios avanzados de Android'],
    faq: [{ q: '¿Qué puedo descargar?', a: 'Contenido libre o propio. Respetá los derechos de autor.' }],
    seoDescription: 'Cliente torrent para Android con buscador de Internet Archive y revisión de archivos con VirusTotal.',
    keywords: [],
    note: 'Descargá solo contenido libre o que tengas derecho a copiar.',
  },
  {
    id: 'pass',
    category: 'utilidades',
    headline: 'Todas tus contraseñas, bajo una sola llave.',
    lead: 'Un gestor de contraseñas que cifra todo en tu teléfono con una contraseña maestra que solo vos sabés, y lo abre con tu huella.',
    problem: 'Repetir la misma contraseña en todos lados es cómodo hasta que se filtra una.',
    solution: 'Una contraseña distinta y fuerte para cada cuenta, guardada en una bóveda cifrada que se abre con tu huella.',
    benefits: [
      { title: 'Cifrado serio', text: 'Formato KeePass 4 con Argon2id y ChaCha20: lo mismo que usan los gestores de código abierto más auditados.' },
      { title: 'Se abre con la huella', text: 'La clave queda en el chip seguro del teléfono y se invalida si alguien suma una huella nueva.' },
      { title: 'Tu OneDrive, si querés', text: 'Una copia cifrada en una carpeta propia de tu OneDrive, al día entre tus teléfonos. Microsoft no puede leerla.' },
      { title: 'Sin encierro', text: 'El archivo abre en KeePassXC en la computadora y en KeePassDX en Android.' },
    ],
    features: [
      'Generador de contraseñas',
      'Bloqueo automático al salir',
      'Portapapeles que se borra solo',
      'Sin capturas de pantalla',
      'Sincronización con OneDrive opcional',
      'Importa y exporta archivos .kdbx',
    ],
    audience: ['Quien usa la misma contraseña en todos lados', 'Quien ya usa KeePass y quiere una app simple', 'Familias que cuidan sus cuentas'],
    faq: [
      { q: '¿Qué pasa si olvido la contraseña maestra?', a: 'Nadie puede abrir la bóveda, ni Campesino ni Microsoft. Elegí una frase que recuerdes.' },
      { q: '¿Necesito OneDrive?', a: 'No. La bóveda vive en tu teléfono; OneDrive es una copia opcional.' },
      { q: '¿Puedo usarla en la computadora?', a: 'Sí. Exportás el archivo .kdbx o lo tomás de OneDrive y lo abrís con KeePassXC.' },
    ],
    seoDescription: 'Gestor de contraseñas para Android compatible con KeePass: cifrado Argon2id y ChaCha20, huella digital y sincronización opcional con OneDrive.',
    keywords: ['gestor de contraseñas android', 'keepass android', 'guardar contraseñas seguro', 'administrador de contraseñas onedrive'],
  },
  {
    id: 'control',
    category: 'utilidades',
    headline: 'El control de la TV se perdió otra vez. Hacelo sonar.',
    lead: 'Un toque desde el teléfono, el widget o los ajustes rápidos y llegás a la opción que hace sonar el control de tu Google TV Streamer.',
    problem: 'El control del Google TV Streamer puede sonar, pero la opción está escondida varios menús adentro de Google Home.',
    solution: 'Campesino Control te deja a un toque de esa opción y te recuerda los pasos, así el control suena mientras todavía lo buscás.',
    benefits: [
      { title: 'A un toque', text: 'Un widget en la pantalla de inicio y un botón en los ajustes rápidos, siempre a mano.' },
      { title: 'Sin vueltas', text: 'Abre Google Home y te muestra los tres pasos para que el control suene 30 segundos.' },
      { title: 'Liviana', text: 'Pesa menos de 100 KB, no pide permisos y no junta datos.' },
    ],
    features: [
      'Widget para la pantalla de inicio',
      'Botón en los ajustes rápidos',
      'Acceso directo desde el ícono',
      'Sin permisos',
    ],
    audience: ['Quien tiene un Google TV Streamer', 'Familias que pierden el control entre los almohadones'],
    faq: [
      { q: '¿Con qué control funciona?', a: 'Con el control por voz del Google TV Streamer, que trae un parlante para sonar.' },
      { q: '¿Necesito Google Home?', a: 'Sí. El control está vinculado al Streamer, y Google solo deja hacerlo sonar desde Google Home, el botón de atrás del Streamer o el Asistente.' },
      { q: '¿Funciona fuera de casa?', a: 'No. El Streamer tiene que estar prendido y el control cerca de él.' },
    ],
    seoDescription: 'Encontrá el control perdido de tu Google TV Streamer: un widget y un botón de ajustes rápidos que te llevan a hacerlo sonar desde Google Home.',
    keywords: ['encontrar control google tv', 'control perdido google tv streamer', 'hacer sonar control remoto', 'buscar mi control'],
  },
  {
    id: 'news',
    category: 'vida-diaria',
    headline: 'Tus diarios en un solo lugar, sin publicidad en el medio.',
    lead: 'Los titulares de once diarios de Argentina, España y Estados Unidos juntos, con fotos, y cada nota abierta limpia, con tu propia suscripción.',
    problem: 'Leer varios diarios es saltar entre apps, cerrar ventanas emergentes y esquivar anuncios que tapan la nota, aun pagando la suscripción.',
    solution: 'Campesino News junta los titulares en una sola lista y abre cada nota con tu sesión de siempre, dejando en pantalla solo la nota: sin anuncios, avisos de cookies ni recomendaciones.',
    benefits: [
      { title: 'Todo junto', text: 'Clarín, Infobae, La Nación, Ámbito, Perfil, Página/12, El País, El Mundo, RTVE, elDiario.es y WSJ en una sola lista, con foto y resumen.' },
      { title: 'Tu suscripción', text: 'Entrás en la página oficial de cada diario y la app recuerda tu sesión para abrir las notas completas.' },
      { title: 'Solo la nota', text: 'Bloquea la publicidad y oculta los avisos de cookies, las cajas de newsletter, los comentarios y las listas de otras notas.' },
    ],
    features: [
      'Once diarios de Argentina, España y Estados Unidos, por sección',
      'Ajustes para elegir qué diarios y qué secciones ver',
      'Agregá cualquier otro feed RSS o Atom',
      'Estado de sesión de cada suscripción en su pestaña',
      'Una semana de noticias guardadas en el teléfono',
    ],
    audience: ['Quien paga una o más suscripciones a diarios', 'Quien lee varios medios todos los días'],
    faq: [
      { q: '¿Necesito una suscripción?', a: 'Los titulares se ven sin cuenta. Para leer las notas completas que cada diario reserva a suscriptores, entrás con tu propia suscripción.' },
      { q: '¿La app ve mi contraseña?', a: 'No. El ingreso se hace en la página oficial de cada diario; la app solo guarda la sesión que el diario deja en el teléfono.' },
      { q: '¿Puedo entrar con Google?', a: 'Google no permite ingresar desde apps como esta. Usá email y contraseña, Apple o Meta.' },
    ],
    seoDescription: 'Lector de noticias para Android: once diarios de Argentina, España y Estados Unidos en una sola lista, con tu suscripción y sin publicidad.',
    keywords: ['lector de noticias android', 'clarin sin publicidad', 'el pais sin anuncios', 'la nacion app sin publicidad', 'leer wsj con suscripcion'],
  },
];

export const copyById = new Map(appCopy.map((app) => [app.id, app]));

// What each platform built by Campesino Solutions implements, taken from its code (December
// 2026). Only what is wired goes here; work in progress says so.
export interface ImpactProject {
  id: string;
  name: string;
  tagline: string;
  text: string;
  implements: { title: string; text: string }[];
  stack: string[];
  devops: string;
  url: string | null;
  icon: string | null;
  color: string;
}

export const impactProjects: ImpactProject[] = [
  {
    id: 'legado',
    name: 'Legado',
    tagline: 'La obra de un artista, cuidada para siempre.',
    text: 'La plataforma de una fundación de arte: catálogo de obras, adquisiciones para coleccionistas, certificados de autenticidad verificables y obras tokenizadas como NFT.',
    implements: [
      { title: 'Obras tokenizadas (NFT)', text: 'Colección NFT de las obras, mostrada en el sitio a través de la API de OpenSea, y seguimiento de la emisión y entrega del NFT a cada coleccionista.' },
      { title: 'Certificados de autenticidad verificables', text: 'Cada certificado lleva una huella SHA-256. Cualquiera puede verificarlo con su código en una página pública, sin cuenta.' },
      { title: 'Historial de propiedad inalterable', text: 'Registro de transferencias encadenado por hash: cada traspaso queda escrito y no se puede modificar ni borrar.' },
      { title: 'Adquisición paso a paso', text: 'Solicitud, aprobación, contrato firmado en la plataforma, pago por transferencia o USDT, envío y certificación.' },
      { title: 'Sitio en 10 idiomas', text: 'Español, inglés, francés, italiano, alemán, ruso, chino, japonés, coreano y árabe, con diseño de derecha a izquierda.' },
      { title: 'App Android de administración', text: 'Obras y su ubicación, propuestas, proveedores, adquisiciones y emisión de certificados, con registro de auditoría.' },
    ],
    stack: ['Angular', 'Firebase Auth', 'Firestore', 'Cloud Storage', 'Cloud Functions', 'OpenSea API', 'Web Crypto (SHA-256)', 'Kotlin', 'Jetpack Compose', 'Hilt'],
    devops: 'GitHub Actions compila, prueba y despliega el sitio en Firebase Hosting; la app de administración se compila y firma sola. Desarrollo local con emuladores de Firebase y Docker.',
    url: 'https://artist-brand-bf5f1.web.app',
    icon: 'legado',
    color: '#85B7EB',
  },
  {
    id: 'firme',
    name: 'Firme',
    tagline: 'Tu próximo techo, sin intermediarios de más.',
    text: 'Un marketplace inmobiliario para particulares y agencias: búsqueda con filtros detallados, mapas, alertas de nuevas propiedades y gestión de interesados.',
    implements: [
      { title: 'Mapas interactivos', text: 'Mapbox GL en cada aviso y al publicar: el dueño ubica la propiedad arrastrando un pin. Control de cuota de mapas en el servidor.' },
      { title: 'Búsqueda avanzada', text: '13 tipos de propiedad, precio, superficie, ambientes, estado, certificado energético y 17 comodidades, con enlaces compartibles.' },
      { title: 'Alertas de nuevas propiedades', text: 'Búsquedas guardadas que avisan en la plataforma cuando aparece un aviso que coincide.' },
      { title: 'Gestión de interesados', text: 'Cada consulta entra a una bandeja con estados: nuevo, contactado, visita agendada, cerrado.' },
      { title: 'Agencias con equipos', text: 'Cinco roles y separación de datos por agencia: cada inmobiliaria ve solo lo suyo.' },
      { title: 'Carga masiva y verificación', text: 'Importación de avisos desde Excel, autocompletado pegando un aviso existente y verificación contra el Catastro.' },
    ],
    stack: ['Angular', 'Mapbox GL', 'Firebase Auth', 'Firestore', 'Cloud Storage', 'Cloud Functions', 'API del Catastro'],
    devops: 'GitHub Actions compila y corre las pruebas en cada cambio, con despliegue a staging y producción. Desarrollo local con emuladores de Firebase y Docker.',
    url: null,
    icon: null,
    color: '#9FD6B0',
  },
  {
    id: 'donaciones',
    name: 'Donaciones',
    tagline: 'Conecta a quien quiere ayudar con quien lo necesita.',
    text: 'Una plataforma que une donantes, beneficiarios y administradores, con campañas aprobadas por la comunidad y los costos a la vista.',
    implements: [
      { title: 'Campañas aprobadas por la comunidad', text: 'Los beneficiarios proponen campañas, la comunidad vota y se aprueban solas al llegar al umbral.' },
      { title: 'Campañas con varios beneficiarios', text: 'Una misma campaña reparte lo donado entre varios beneficiarios según reglas de distribución.' },
      { title: 'Transparencia', text: 'Página pública con los costos de la plataforma, seguimiento del estado de cada donación y registro de auditoría.' },
      { title: 'Pagos según el país', text: 'Elige el medio de pago según el país del donante y la campaña. Integración con Stripe y Mercado Pago en desarrollo.' },
      { title: 'Privacidad (RGPD)', text: 'Exportación de datos y eliminación de cuenta a pedido, con las donaciones anonimizadas.' },
      { title: 'Control de costos en la nube', text: 'Alerta de presupuesto que corta la facturación si se supera el límite.' },
    ],
    stack: ['Angular', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Pub/Sub', 'Cloud Billing API', 'Stripe', 'Mercado Pago'],
    devops: 'GitHub Actions compila, prueba y despliega en Firebase en cada cambio. Desarrollo local con emuladores de Firebase, Docker y Makefile.',
    url: 'https://donaciones-5476d.web.app',
    icon: null,
    color: '#F2B880',
  },
];
