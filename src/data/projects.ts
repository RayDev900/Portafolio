import sgrImage from "@/assets/sgr-img.jpg";
import landingImage from "@/assets/landing-img.jpg";
import ecommerceImage from "@/assets/ecommerce-img.jpg";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: string;
  role: string;
  image: string;
  liveUrl: string;
  repoUrl: string;
  stack: string[];
  overview: string;
  challenge: string[];
  solution: string[];
  features: { title: string; text: string }[];
  outcomes: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    id: "sgr-full-stack",
    title: "Sistema de gestión de reservas",
    subtitle: "Bristo · Reservas, roles y analítica para restaurante",
    description: "Sistema completo de reservas con panel de administración, roles y base de datos.",
    category: "Full-stack",
    year: "2026",
    role: "Desarrollo full-stack",
    image: sgrImage,
    liveUrl: "https://sgr-full-stack.vercel.app/",
    repoUrl: "https://github.com/RayDev900/SGR-full-stack",
    stack: ["React", "React Router", "Node.js", "Express", "PostgreSQL", "JWT"],
    overview:
      "Bristo resuelve un problema muy concreto de un restaurante: evitar reservas duplicadas, repartir mesas por zonas y dar al equipo visibilidad de la demanda. Construí la interfaz por roles y una API modular en Node/Express con PostgreSQL y autenticación JWT + bcrypt.",
    challenge: [
      "Reservas solapadas en la misma franja horaria y mesas mal asignadas.",
      "Zonas del local sin una organización clara.",
      "Sin control de acceso: admin, empleado y cliente compartían las mismas pantallas.",
      "Sin métricas para decidir cuándo reforzar el equipo o ampliar capacidades.",
    ],
    solution: [
      "Validación automática que impide duplicados y exige una duración mínima de una hora.",
      "Asignación dinámica de mesas según disponibilidad y zona seleccionada.",
      "Control de acceso por roles (RBAC) aplicado tanto en el cliente como en el servidor.",
      "Panel de analítica con reservas semanales y mensuales, tasa de cancelación y zonas más demandadas.",
    ],
    features: [
      {
        title: "Reservas",
        text: "Crear, cancelar y consultar reservas con validación automática de disponibilidad.",
      },
      {
        title: "Usuarios y roles",
        text: "Altas de usuarios, historial por cliente y tres perfiles: admin, empleado y usuario.",
      },
      {
        title: "Zonas y mesas",
        text: "Gestión del espacio del restaurante y reparto de mesas por zona.",
      },
      {
        title: "Analítica",
        text: "Métricas de demanda, cancelaciones y áreas más solicitadas para tomar decisiones.",
      },
    ],
    outcomes: [
      { value: "3", label: "roles con permisos propios" },
      { value: "6", label: "módulos en la API" },
      { value: "Live", label: "demo desplegada" },
    ],
  },
  {
    id: "landing-clinica",
    title: "Landing page para clínica",
    subtitle: "Salud Integral · Captación de citas online",
    description: "Sitio para una clínica, optimizado en velocidad y accesibilidad.",
    category: "Landing page",
    year: "2026",
    role: "Diseño y maquetación",
    image: landingImage,
    liveUrl: "https://landing-tailwind-e2mg.vercel.app/",
    repoUrl: "https://github.com/RayDev900/landing-tailwind",
    stack: ["HTML", "Tailwind CSS", "Vercel"],
    overview:
      "Landing para una clínica de atención integral pensada para convertir visitas en citas: mensaje claro desde el primer pantallazo, servicios explicados sin jerga y un botón de agenda siempre a mano. Maquetado con HTML semántico y Tailwind CSS, sin frameworks de animación.",
    challenge: [
      "Transmitir confianza y cercanía en un sector donde la primera impresión lo es todo.",
      "Explicar servicios médicos de forma sencilla y escaneable.",
      "Que funcione igual de bien en móvil que en escritorio.",
      "Cargar rápido y ser accesible sin añadir dependencias pesadas.",
    ],
    solution: [
      "Jerarquía visual clara: titular, beneficio y CTA de 'Agendar cita' por encima del pliegue.",
      "Secciones de servicios, equipo, testimonios y contacto con ritmo y tono coherente.",
      "Diseño mobile-first con Tailwind CSS y breakpoints controlados.",
      "HTML semántico, contrastes cuidados y enlaces con texto descriptivo.",
    ],
    features: [
      {
        title: "CTA de agenda",
        text: "Llamada a la acción visible en la cabecera y en las secciones clave.",
      },
      {
        title: "Servicios",
        text: "Consulta general, especialidades y atención a domicilio explicados con claridad.",
      },
      {
        title: "Confianza",
        text: "Equipo, testimonios y cifras de experiencia para reforzar la credibilidad.",
      },
      {
        title: "Rendimiento",
        text: "Maquetación ligera: HTML + Tailwind, sin bibliotecas de animación.",
      },
    ],
    outcomes: [
      { value: "Mobile", label: "first" },
      { value: "A11y", label: "semántica y contraste" },
      { value: "Vercel", label: "despliegue continuo" },
    ],
  },
  {
    id: "ecommerce-apex",
    title: "Tienda Ecommerce",
    subtitle: "Apex Hardware · Catálogo, carrito y backend con Prisma",
    description: "Tienda de tecnología con catálogo de componentes, ofertas y carrito de compras.",
    category: "E-commerce",
    year: "2026",
    role: "Desarrollo full-stack",
    image: ecommerceImage,
    liveUrl: "https://e-commerce-virid-three-71.vercel.app/",
    repoUrl: "https://github.com/RayDev900/E-commerce",
    stack: ["React", "React Router", "Tailwind CSS", "Express", "Prisma", "PostgreSQL"],
    overview:
      "Apex Hardware es una tienda online de PCs, laptops y periféricos. El catálogo permite filtrar y comparar productos, mientras el carrito y la autenticación se apoyan en una API Express + Prisma sobre PostgreSQL. También definió la paleta de color y sus tokens para Tailwind v4 y v3.",
    challenge: [
      "Mostrar un catálogo amplio sin que la navegación se vuelva confusa.",
      "Gestionar stock, ofertas y categorías con datos consistentes.",
      "Carrito, autenticación y pedidos con reglas de negocio claras.",
      "Mantener una identidad visual sólida entre marketing y producto.",
    ],
    solution: [
      "Interfaz React con rutas claras, filtros por categoría y fichas de producto legibles.",
      "API REST con Express, validación con Zod y modelo de datos con Prisma.",
      "Autenticación con JWT/bcrypt y opción de acceso con Google OAuth.",
      "Sistema de diseño documentado con tokens para Tailwind v4, v3 y CSS puro.",
    ],
    features: [
      {
        title: "Catálogo",
        text: "Productos por categoría, búsqueda, ofertas y fichas con especificaciones.",
      },
      {
        title: "Carrito",
        text: "Añadir, quitar y ajustar cantidades con una experiencia consistente.",
      },
      {
        title: "Cuenta",
        text: "Registro, inicio de sesión y acceso con Google, con sesiones protegidas.",
      },
      {
        title: "Backend",
        text: "Express + Prisma + PostgreSQL, con rate limiting, validación y seed de datos.",
      },
    ],
    outcomes: [
      { value: "3", label: "capas: web, API y datos" },
      { value: "6", label: "tokens de marca" },
      { value: "Live", label: "tienda desplegada" },
    ],
  },
];

export const getProject = (id: string | undefined) => projects.find((p) => p.id === id);

export const getNextProject = (id: string): Project => {
  const index = projects.findIndex((p) => p.id === id);
  return projects[(index + 1) % projects.length] ?? projects[0]!;
};
