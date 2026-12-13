// The technology solutions Campesino builds for organizations. Each one points to work that
// already exists (a product of the suite or an Impact platform), never to invented clients.

export interface Solution {
  id: string;
  name: string;
  pitch: string;
  problem: string;
  deliver: string[];
  stack: string[];
  proof: { label: string; href: string; text: string };
  color: string;
  icon: string;
}

export const solutions: Solution[] = [
  {
    id: 'tokenizacion',
    name: 'Tokenización y activos digitales',
    pitch: 'Convertimos un activo real en un registro digital verificable: quién es el dueño, de dónde viene y que es auténtico.',
    problem: 'Una obra, un certificado o una participación vive en papeles que se pierden, se copian o no se pueden verificar desde otro país.',
    deliver: [
      'Obras y activos tokenizados como NFT, con su colección integrada a tu sitio',
      'Certificados de autenticidad con huella SHA-256, verificables por cualquiera con un código',
      'Historial de propiedad encadenado por hash: cada transferencia queda escrita y no se puede borrar',
      'Paneles y app de administración para emitir, transferir y consultar, sin que nadie tenga que saber de blockchain',
    ],
    stack: ['NFT', 'OpenSea API', 'SHA-256', 'Contratos inteligentes', 'Firebase'],
    proof: { label: 'Legado', href: '/impacto/#legado', text: 'Creada por Campesino Solutions: obras tokenizadas como NFT, certificados verificables por hash e historial de propiedad inalterable.' },
    color: '#85B7EB',
    icon: 'M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3 6.7 3.7L12 11.7 5.3 8 12 4.3ZM5 9.7l6 3.3v6.7l-6-3.3V9.7Zm8 10v-6.7l6-3.3v6.7l-6 3.3Z',
  },
  {
    id: 'plataformas',
    name: 'Plataformas web y marketplaces',
    pitch: 'Diseñamos y construimos la plataforma que conecta a tus usuarios: compradores y vendedores, donantes y causas, agencias e interesados.',
    problem: 'Un negocio que crece termina atado a planillas, mensajes y herramientas que no hablan entre sí.',
    deliver: [
      'Marketplaces con publicación, búsqueda y captación de interesados',
      'Portales con roles: administradores, colaboradores y público',
      'Mapas interactivos, búsqueda avanzada y alertas cuando aparece lo que el usuario busca',
      'Autenticación, notificaciones y paneles de gestión',
      'Diseño a medida, rápido en el celular y listo para buscadores',
    ],
    stack: ['Angular', 'TypeScript', 'Mapbox', 'Firebase', 'Cloud Functions', 'Firestore'],
    proof: { label: 'Firme y Donaciones', href: '/impacto/', text: 'Creadas por Campesino Solutions: un marketplace inmobiliario con mapas y alertas, y una plataforma de donaciones con campañas votadas por la comunidad.' },
    color: '#9FD6B0',
    icon: 'M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 5v9h16V9H4Zm0-3v1h16V6H4Zm2 5h6v5H6v-5Zm8 0h4v2h-4v-2Zm0 3h4v2h-4v-2Z',
  },
  {
    id: 'apps',
    name: 'Apps para teléfono, TV y auto',
    pitch: 'Apps nativas de Android que la gente usa todos los días: en el teléfono, en la pantalla grande del living y en el auto.',
    problem: 'Tu servicio necesita estar donde está tu cliente, y casi nadie piensa en la TV o en el auto.',
    deliver: [
      'Apps nativas para teléfono y tablet',
      'Interfaces para Android TV, pensadas para el control remoto',
      'Integración con Android Auto',
      'Publicación en Google Play o descarga directa, con actualizaciones automáticas',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Compose for TV', 'Android Auto', 'Room', 'Media3'],
    proof: { label: 'La suite Campesino', href: '/apps/', text: 'Apps propias para teléfono, tablet y Android TV.' },
    color: '#E9B949',
    icon: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 2v14h8V4H8Zm4 15.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  },
  {
    id: 'nube',
    name: 'Nube en Azure',
    pitch: 'Llevamos tus sistemas a Microsoft Azure con una arquitectura que escala sola, se monitorea y cuesta lo que tiene que costar.',
    problem: 'Servidores propios que se caen, se quedan chicos o nadie sabe mantener, y facturas de nube que crecen sin control.',
    deliver: [
      'Migración y arquitectura en Azure: aplicaciones, funciones y bases de datos',
      'Identidad y acceso seguro con Microsoft Entra ID',
      'Integración con Microsoft 365, OneDrive y Microsoft Graph',
      'Monitoreo, alertas y control de costos',
    ],
    stack: ['Azure App Service', 'Azure Functions', 'Azure SQL', 'Entra ID', 'Microsoft Graph', '.NET'],
    proof: { label: 'Campesino Edition', href: '/apps/edition/', text: 'Integración con OneDrive para usar la música de fondo que el usuario ya tiene en su nube.' },
    color: '#5DA9E9',
    icon: 'M6.5 19a4.5 4.5 0 0 1-.9-8.9A6 6 0 0 1 17.3 8.6 5.2 5.2 0 0 1 17.5 19h-11Z',
  },
  {
    id: 'borde',
    name: 'Rendimiento y seguridad con Cloudflare',
    pitch: 'Tu sitio rápido en cualquier país y protegido contra ataques, con la red de Cloudflare delante de todo.',
    problem: 'Un sitio lento pierde clientes, y uno sin protección queda expuesto a bots, ataques y caídas.',
    deliver: [
      'CDN y caché global para cargar en milisegundos',
      'Protección contra ataques DDoS, firewall de aplicaciones y control de bots',
      'Lógica en el borde con Workers y almacenamiento con R2',
      'DNS, certificados y acceso Zero Trust para equipos remotos',
    ],
    stack: ['Cloudflare CDN', 'Workers', 'R2', 'WAF', 'Zero Trust', 'DNS'],
    proof: { label: 'Campesino Speed', href: '/apps/speed/', text: 'Mide la conexión contra la red de Cloudflare, con un respaldo de M-Lab.' },
    color: '#F6A04D',
    icon: 'M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm0 2.2 6 2.2V11c0 3.9-2.5 7.6-6 8.8-3.5-1.2-6-4.9-6-8.8V6.4l6-2.2Z',
  },
  {
    id: 'automatizacion',
    name: 'Automatización y DevOps',
    pitch: 'Que el software se pruebe, se publique y se actualice solo. Tu equipo se dedica a construir, no a hacer pasos a mano.',
    problem: 'Publicar una versión depende de una persona, lleva una tarde y a veces sale mal.',
    deliver: [
      'Integración y despliegue continuo para web, apps y servicios',
      'Versionado, notas de versión y firma automática',
      'Sitios y catálogos que se actualizan solos con cada versión',
      'Infraestructura como código, repetible y auditable',
    ],
    stack: ['GitHub Actions', 'Docker', 'Firebase Emulators', 'Azure DevOps', 'Terraform'],
    proof: { label: 'Todos nuestros proyectos', href: '/novedades/', text: 'Los 15 proyectos de Campesino Labs, apps y plataformas, compilan, prueban y se publican con GitHub Actions.' },
    color: '#B9A3F0',
    icon: 'M12 4V1L8 5l4 4V6a6 6 0 0 1 5.7 7.9l1.5 1.5A8 8 0 0 0 12 4Zm-5.7 4.1L4.8 6.6A8 8 0 0 0 12 20v3l4-4-4-4v3a6 6 0 0 1-5.7-7.9Z',
  },
];

export interface TechGroup {
  name: string;
  text: string;
  items: string[];
}

export const techGroups: TechGroup[] = [
  { name: 'Móvil', text: 'Apps nativas para teléfono, tablet, TV y auto.', items: ['Kotlin', 'Jetpack Compose', 'Compose for TV', 'Android Auto', 'CameraX', 'Media3'] },
  { name: 'Web', text: 'Sitios y plataformas rápidos, accesibles y fáciles de mantener.', items: ['Angular', 'Astro', 'TypeScript', 'Node.js', 'Mapbox', '10 idiomas'] },
  { name: 'Nube', text: 'Infraestructura que escala sola y se paga por uso.', items: ['Microsoft Azure', 'Firebase', 'Cloud Functions', 'Google Cloud', 'Microsoft Graph'] },
  { name: 'Borde y seguridad', text: 'Velocidad global y protección delante de cada sistema.', items: ['Cloudflare', 'Workers', 'R2', 'Zero Trust'] },
  { name: 'Tokenización', text: 'Propiedad, autenticidad y trazabilidad verificables.', items: ['NFT', 'OpenSea', 'Certificados SHA-256', 'Registros encadenados', 'Contratos inteligentes'] },
  { name: 'Automatización', text: 'Del commit a producción sin pasos manuales.', items: ['GitHub Actions', 'Docker', 'Firebase Emulators', 'Azure DevOps', 'Terraform'] },
  { name: 'Datos', text: 'Información ordenada, disponible y segura.', items: ['Firestore', 'Azure SQL', 'Room', 'Python'] },
];

export const process = [
  { name: 'Entender', text: 'Escuchamos el problema y lo bajamos a una frase. Si no se entiende en una frase, todavía no está claro.' },
  { name: 'Diseñar', text: 'Elegimos la tecnología justa, ni más ni menos, y te mostramos cómo va a funcionar antes de construir.' },
  { name: 'Construir', text: 'Entregas cortas, que podés probar desde la primera semana. Todo queda versionado y documentado.' },
  { name: 'Operar', text: 'Publicación automática, monitoreo y mejoras continuas. El sistema sigue trabajando cuando nadie lo mira.' },
];
