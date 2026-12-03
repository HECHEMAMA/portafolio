import type { ImageMetadata } from 'astro';
import clinicalImage from '../assets/sistema-gestion-procesos-clinicos.jpeg';

export const profile = {
	name: 'Jeremmy F. Gonzalez',
	shortName: 'Jeremmy Gonzalez',
	initials: 'JG',
	role: 'Desarrollador de software',
	headline: 'Desarrollo web, sistemas con IA y tiendas listas para vender.',
	bio: 'Soy Jeremmy F. Gonzalez, TSU en Informática y estudiante de último año de Ingeniería Informática. Construyo aplicaciones web con PHP y Laravel, soluciones en Python e IA, y tiendas en WordPress con pasarela a WhatsApp.',
	availability: 'Remoto · Medio tiempo o por tareas · Venezuela (UTC-4)',
	location: 'Venezuela (UTC-4)',
	educationShort: 'TSU en Informática · Ing. Informática (último año)',
	languages: 'Español nativo · Inglés técnico',
	email: 'jeremmy.gonzalez.dev@gmail.com',
	github: 'https://github.com/HECHEMAMA',
	githubUser: 'HECHEMAMA',
	linkedin: 'https://www.linkedin.com/in/jeremmy-gonzalez-estrada-b8b8ba284/',
	avatar: 'https://github.com/HECHEMAMA.png?size=240',
} as const;

export const navigation = [
	{ label: 'Servicios', href: '#servicios' },
	{ label: 'Proyectos', href: '#proyectos' },
	{ label: 'Stack', href: '#tecnologias' },
	{ label: 'Preguntas', href: '#faq' },
] as const;

export const heroStats = [
	{ value: '5 tiendas', label: 'WordPress + WooCommerce' },
	{ value: 'PHP · Python', label: 'Frontend y Backend' },
	{ value: 'UTC-4', label: 'Horario flexible y noches' },
] as const;

export const heroSkills = [
	{ icon: 'code', title: 'PHP & Laravel', meta: 'Nivel alto' },
	{ icon: 'storefront', title: 'WordPress / Woo', meta: 'Plugin WhatsApp' },
	{ icon: 'smart_toy', title: 'Python & Flujos con IA', meta: 'Reglas y skills' },
] as const;

export interface Service {
	title: string;
	icon: string;
	description: string;
	preselect: string;
	cta: string;
	tone?: 'primary' | 'accent';
}

export const services: Service[] = [
	{
		title: 'Tiendas WordPress',
		icon: 'storefront',
		description:
			'Configuración integral con WooCommerce, optimización de imágenes, carga de inventario, capacitación y pasarela a WhatsApp.',
		preselect: 'Tienda WordPress',
		cta: 'Cotizar tienda',
	},
	{
		title: 'Aplicaciones Laravel',
		icon: 'web_asset',
		description:
			'Sistemas web a medida en PHP/Laravel con MySQL o PostgreSQL y contenedores Docker para digitalizar procesos internos.',
		preselect: 'Aplicación Web',
		cta: 'Cotizar sistema',
	},
	{
		title: 'Python e IA',
		icon: 'bolt',
		description:
			'Automatizaciones en Python, integración de modelos preentrenados y desarrollo asistido por reglas y skills definidos.',
		preselect: 'Automatización / IA',
		cta: 'Automatizar',
		tone: 'accent',
	},
	{
		title: 'Soporte TI y Web',
		icon: 'dns',
		description:
			'Mantenimiento de sitios existentes, optimización de rendimiento, bases de datos y soporte técnico remoto.',
		preselect: 'Solución TI',
		cta: 'Consultar TI',
	},
];

export type ProjectCategory = 'Astro' | 'laravel' | 'ia' | 'wordpress';

export interface ProjectMetric {
	value: string;
	label: string;
}

export interface ProjectModule {
	icon: string;
	title: string;
	description: string;
}

export interface ProjectDetail {
	badge: string;
	location: string;
	longDescription: string;
	metrics: ProjectMetric[];
	problem: string;
	solution: string;
	modulesTitle: string;
	modules: ProjectModule[];
	ctaTitle: string;
	ctaDescription: string;
	footerStack: string;
}

export interface Project {
	slug: string;
	title: string;
	category: ProjectCategory;
	categoryLabel: string;
	badge: string;
	badgeTone: 'primary' | 'accent';
	context: string;
	description: string;
	stack: string[];
	preselect: string;
	ctaLabel: string;
	coverIcon: string;
	image?: ImageMetadata;
	imageAlt?: string;
	detail?: ProjectDetail;
}

export const projects: Project[] = [
	{
		slug: 'sistema-clinico',
		title: 'Sistema de Procesos Clínicos',
		category: 'laravel',
		categoryLabel: 'PHP / Laravel',
		badge: 'Equipo de 3',
		badgeTone: 'primary',
		context: 'Servicio de Dermatología · Ciudad Hospitalaria Enrique Tejera',
		description:
			'Digitaliza historias clínicas que se llevaban en papel para reducir el tiempo de búsqueda y el costo de creación por paciente (en etapa pre-producción).',
		stack: ['Laravel', 'Docker', 'MySQL'],
		preselect: 'Aplicación Web',
		ctaLabel: 'Cotizar similar',
		coverIcon: 'clinical_notes',
		image: clinicalImage,
		imageAlt: 'Sistema de Gestión de Procesos Clínicos en computadora portátil',
		detail: {
			badge: 'Proyecto en equipo · Pre-producción',
			location: 'Servicio de Dermatología · Ciudad Hospitalaria Enrique Tejera',
			longDescription:
				'Aplicación web desarrollada en Laravel, Docker y MySQL junto a un equipo de 3 personas para digitalizar historias clínicas en papel, agilizar la búsqueda de expedientes y reducir el costo por cada nuevo paciente.',
			metrics: [
				{ value: '3 personas', label: 'Equipo de desarrollo colaborativo' },
				{ value: 'Laravel · MySQL', label: 'Arquitectura web en contenedores Docker' },
				{ value: 'Pre-producción', label: 'Digitalización integral de historias' },
			],
			problem:
				'El Servicio de Dermatología manejaba las historias clínicas en papel, lo que hacía lenta la búsqueda de antecedentes en archivos físicos y generaba un costo recurrente de papelería por cada nuevo paciente.',
			solution:
				'Construimos una plataforma web en Laravel con base de datos MySQL y entorno Docker para registrar, consultar y actualizar historias clínicas digitales desde cualquier equipo autorizado del servicio.',
			modulesTitle: 'Módulos y enfoque técnico',
			modules: [
				{
					icon: 'clinical_notes',
					title: 'Historias clínicas digitales',
					description:
						'Registro estructurado de pacientes, antecedentes y evolución sin depender de formularios físicos.',
				},
				{
					icon: 'search',
					title: 'Búsqueda rápida de expedientes',
					description:
						'Consulta inmediata por paciente o fecha para reducir el tiempo de búsqueda en consulta.',
				},
				{
					icon: 'savings',
					title: 'Reducción de costos en papel',
					description:
						'Disminución directa del gasto operativo al crear cada nueva historia clínica digitalmente.',
				},
				{
					icon: 'deployed_code',
					title: 'Entorno con Docker y MySQL',
					description:
						'Despliegue reproducible con control de versiones en Git y estructura mantenible en Laravel.',
				},
			],
			ctaTitle: '¿Necesitas digitalizar un proceso similar?',
			ctaDescription:
				'Disponible para trabajo remoto, de medio tiempo o por tareas en PHP, Laravel, Python y WordPress.',
			footerStack: 'PHP · Laravel · MySQL · Docker',
		},
	},
	{
		slug: 'tiendas-wordpress',
		title: '5 Tiendas con WordPress',
		category: 'wordpress',
		categoryLabel: 'WordPress',
		badge: 'Plugin propio',
		badgeTone: 'accent',
		context: 'Experiencia Freelance · WooCommerce + WhatsApp',
		description:
			'Configuración integral, diseño según referencias, optimización de imágenes, capacitación al cliente y pasarela de pedidos a WhatsApp con plugin propio.',
		stack: ['WordPress', 'WooCommerce', 'PHP'],
		preselect: 'Tienda WordPress',
		ctaLabel: 'Cotizar tienda',
		coverIcon: 'storefront',
	},
	{
		slug: 'analisis-lesiones-ia',
		title: 'Sistema de análisis de lesiones dermatológicas',
		category: 'ia',
		categoryLabel: 'Python / IA',
		badge: 'Proyecto individual',
		badgeTone: 'accent',
		context: 'Python · Modelo de IA preentrenado · PostgreSQL',
		description:
			'Aplicación de apoyo diagnóstico que procesa imágenes clínicas mediante un modelo de inteligencia artificial preentrenado para ayudar al especialista a llegar a una conclusión más rápida.',
		stack: ['Python', 'IA Preentrenada', 'PostgreSQL'],
		preselect: 'Automatización / IA',
		ctaLabel: 'Cotizar proyecto IA',
		coverIcon: 'smart_toy',
	},
];

export const projectCategories = [
	{ id: 'laravel', label: 'PHP / Laravel' },
	{ id: 'ia', label: 'Python / IA' },
	{ id: 'wordpress', label: 'WordPress' },
] as const;

export const techGroups = [
	{
		title: 'Lenguajes y Frameworks',
		description: 'PHP (nivel alto), Python, Laravel, WordPress y WooCommerce.',
	},
	{
		title: 'Datos y Herramientas',
		description: 'MySQL, PostgreSQL, Docker, Git, GitHub y PNPM.',
	},
] as const;

export const aiMethod = {
	title: 'Cómo uso la IA al desarrollar',
	description:
		'Antes de cada proyecto defino reglas y skills de arquitectura, convenciones y buenas prácticas. Reviso cada entrega contra ellas: la IA acelera la ejecución, pero las decisiones técnicas siguen siendo mías.',
} as const;

export const education = [
	{ title: 'Ingeniería Informática', detail: 'En curso · Último año' },
	{ title: 'TSU en Informática', detail: 'Graduado (2022 – 2024)' },
] as const;

export const faqs = [
	{
		question: '¿Qué métodos de pago aceptas y cómo se abona un proyecto?',
		answer:
			'Trabajo habitualmente con 50% al iniciar y 50% contra entrega y conformidad, o pagos por hitos/tareas en proyectos medianos. Acepto billeteras digitales, PayPal, Binance/USDT y transferencias locales.',
	},
	{
		question: '¿Con qué tipo de clientes o equipos estás dispuesto a trabajar?',
		answer:
			'Trabajo con emprendedores, profesionales independientes, comercios y también con equipos de desarrollo que necesiten apoyo remoto de medio tiempo o por tareas en PHP, Laravel, WordPress o Python.',
	},
	{
		question: '¿Cuál es tu disponibilidad horaria?',
		answer:
			'Estoy disponible para trabajo remoto de medio tiempo, por tareas o proyectos completos, con horario flexible incluyendo noches (zona horaria Venezuela UTC-4).',
	},
] as const;

export const serviceOptions = [
	'Tienda WordPress',
	'Aplicación Web',
	'Automatización / IA',
	'Solución TI',
] as const;

export type ServiceOption = (typeof serviceOptions)[number];
