import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, PLATFORM_ID, signal } from '@angular/core';
import { RombButton } from '../../shared/romb-button/romb-button';
import { HitoTimeline } from '../../shared/models/hito-timeline/hito-timeline';

@Component({
  selector: 'app-history',
  imports: [CommonModule, RombButton],
  standalone: true,
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  public hitos = signal<HitoTimeline[]>([
    {
      id: 'step1',
      titulo: 'ARMAKITCHEN — Programador Junior Full-Stack',
      fecha: 'Sep. 2026 – Nov. 2026',
      descripcion: [
        'Empresa de fabricación de muebles en Murcia. Tuve un papel central en el software de gestión y producción, que hoy funciona en la fábrica y con varios clientes.',
        '- Desarrollé dos ERP completas con Angular, TypeScript, PHP y MariaDB: una de clientes en la nube y otra de fábrica en red local, sincronizadas vía API REST sobre cinco bases de datos.',
        '- Creé un diseñador visual de informes PDF con plantillas configurables, conexión a datos, fórmulas y formato condicional.',
        '- Dejé una base ordenada y preparada para crecer: componentes reutilizables en Angular (Signals, standalone) y estilos comunes para las dos ERP, para que cualquier actualización futura fuera sencilla.',
        '- Co-desarrollé el configurador 3D (Three.js) con el que los clientes diseñan su cocina o habitación, y me encargué de integrarlo en las ERP.',
        '- Desarrollé la mayor parte de la aplicación de escritorio para Windows (Rust y WebView2), además del login, las sesiones y los permisos.',
        '- Mantuve los procesos de compilación y publicación, y propuse OpenProject y KeePass, que la empresa adoptó.',
        'El contrato terminó por motivos de la empresa, ajenos a mi trabajo, y mi responsable me firmó una carta de recomendación.',
      ],
    },
    {
      id: 'step2',
      titulo: 'Cartif — Desarrollador Full-Stack',
      fecha: 'Feb. 2026 – Jun. 2026',
      descripcion: [
        'Desarrollé un módulo Kanban integrado en el ERP corporativo, que replica el flujo de GitLab y que el equipo técnico sigue usando.',
        '- Análisis de requisitos con el equipo y modelado de la base de datos relacional.',
        '- Lógica de negocio en APIs .NET e interfaz responsive con Angular.',
        '- Pruebas funcionales con Jest e integración y despliegue continuo con GitLab CI.',
        'Trabajé con Scrum en sprints reales y entregué en plazo.',
      ],
    },
    {
      id: 'step3',
      titulo: 'IES Galileo — Técnico Superior en DAW',
      fecha: 'Sep. 2025 – Jun. 2026',
      descripcion: [
        'Ciclo Superior en Desarrollo de Aplicaciones Web, al que accedí directamente desde DAM para completar mi formación en el lado servidor y cliente.',
        'Terminé con un 9,2. Mi TFG fue una plataforma web en PHP, JavaScript y PostgreSQL para buscar centros de protección animal en Castilla y León, con especial cuidado en la experiencia de usuario.',
      ],
    },
    {
      id: 'step4',
      titulo: 'Proyectos propios y freelance',
      fecha: 'Ene. 2025 – Ago. 2026',
      descripcion: [
        'Al terminar DAM me formé por mi cuenta en JavaScript, Spring Boot, MySQL y Angular, y empecé a construir proyectos reales de principio a fin: arquitectura, front-end, back-end, despliegue y mantenimiento.',
        '- JDS Puertas y Ventanas (Mallorca, subcontratación): núcleo de un configurador 3D paramétrico en Unity (C# / WebGL) para carpintería a medida, conectado a los servicios de presupuestos.',
        '- Acortador de URLs empresarial: Spring Boot y Angular con arquitectura hexagonal, en producción de forma estable.',
        '- Jhon Quality Delivery: diseño de la web y calculadora de presupuestos para una empresa de transporte, con un 37 % más de captación de clientes medido con Google Analytics.',
        '- Catálogo de series y películas con Angular y Firebase, que uso como banco de pruebas.',
      ],
    },
    {
      id: 'step5',
      titulo: 'Serbatic — Desarrollador Back-end',
      fecha: 'Sep. 2024 – Dic. 2024',
      descripcion: [
        'Mi primera experiencia profesional.',
        '- Desarrollé yo solo una tienda web, con pruebas de integración en Postman.',
        '- Colaboré en el diseño y desarrollo de un microservicio acortador de URLs que redujo un 20 % el tiempo de redirección de enlaces internos.',
        'Fue mi primer contacto con IntelliJ, Docker y el trabajo en equipo, y el punto de partida de mi perfil back-end.',
      ],
    },
    {
      id: 'step6',
      titulo: 'Instituto San Viator — Técnico Superior en DAM',
      fecha: 'Sep. 2022 – Jun. 2024',
      descripcion: [
        'Ciclo Superior en Desarrollo de Aplicaciones Multiplataforma, donde aprendí programación orientada a objetos con Java, además de Python y Android nativo.',
        'Terminé con un 7,3. Mi TFG fue una app Android de comandas para bares y restaurantes, en Java con Firebase.',
      ],
    },
  ]);

  public hitoActivoId = signal<string>('step1');
  public hitoVisible = signal<HitoTimeline | null>(null);

  public isIntersecting = signal<boolean>(false);
  public isExiting = signal<boolean>(false);
  private lastScrollY = 0;
  private observer: IntersectionObserver | null = null;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.hitoVisible.set(this.hitos()[0]);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          const currentScrollY = window.scrollY;
          const scrollingDown = currentScrollY > this.lastScrollY;
          this.lastScrollY = currentScrollY;

          if (entry.isIntersecting) {
            this.isExiting.set(false);
            this.isIntersecting.set(true);
          } else if (this.isIntersecting()) {
            this.isExiting.set(scrollingDown);
            this.isIntersecting.set(false);
          }
        },
        {
          threshold: [0.05, 0.15],
          rootMargin: '0px',
        },
      );

      this.observer.observe(this.el.nativeElement);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  public seleccionarHito(id: string) {
    if (this.hitoActivoId() === id) return;

    this.hitoActivoId.set(id);

    this.hitoVisible.set(null);

    setTimeout(() => {
      const hito = this.hitos().find((h) => h.id === id) ?? null;
      this.hitoVisible.set(hito);
    }, 0);
  }
}
