import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, PLATFORM_ID, signal } from '@angular/core';
import { SeccionTecnologias } from '../../shared/models/seccion-tecnologias/seccion-tecnologias';

const ICONO = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

@Component({
  selector: 'app-tecnologies',
  imports: [],
  standalone: true,
  templateUrl: './tecnologies.html',
  styleUrl: './tecnologies.scss',
})
export class Tecnologies {
  public isIntersecting = signal<boolean>(false);
  public isExiting = signal<boolean>(false);
  private lastScrollY = 0;
  private observer: IntersectionObserver | null = null;

  public seccionActiva = signal<number>(0);

  public isAnimating = signal<boolean>(false);

  public secciones: SeccionTecnologias[] = [
    {
      nombre: 'Frontend',
      iconoClase: 'html',
      tecnologias: [
        { nombre: 'Angular', iconoClase: 'logos/angularLogo.webp', tamano: 80 },
        { nombre: 'TypeScript', iconoClase: 'logos/typescritptLogo.webp', tamano: 120 },
        { nombre: 'JavaScript', iconoClase: 'logos/javascriptLogo.webp', tamano: 70 },
        { nombre: 'HTML', iconoClase: 'logos/htmlLogo.webp', tamano: 70 },
        { nombre: 'CSS / SCSS', iconoClase: 'logos/cssLogo.webp', tamano: 70 },
        { nombre: 'RxJS', iconoClase: ICONO('reactivex'), tamano: 60 },
      ],
    },
    {
      nombre: 'Backend',
      iconoClase: 'terminal',
      tecnologias: [
        { nombre: 'Java', iconoClase: 'logos/javaLogo.webp', tamano: 50 },
        { nombre: 'Spring Boot', iconoClase: 'logos/springbootLogo.webp', tamano: 80 },
        { nombre: '.NET', iconoClase: 'logos/netLogo.webp', tamano: 45 },
        { nombre: 'C#', iconoClase: 'logos/csharpLogo.webp', tamano: 80 },
        { nombre: 'PHP', iconoClase: 'logos/phpLogo.webp', tamano: 80 },
        { nombre: 'Jakarta', iconoClase: 'logos/jakartaLogo.webp', tamano: 80 },
      ],
    },
    {
      nombre: 'Bases de datos',
      iconoClase: 'dns',
      tecnologias: [
        { nombre: 'MariaDB', iconoClase: ICONO('mariadb'), tamano: 60 },
        { nombre: 'MySQL', iconoClase: 'logos/mySQlLogo.webp', tamano: 70 },
        { nombre: 'PostgreSQL', iconoClase: 'logos/postgresLogo.webp', tamano: 50 },
        { nombre: 'Firebase', iconoClase: 'logos/firebaseLogo.webp', tamano: 70 },
      ],
    },
    {
      nombre: '3D, escritorio y móvil',
      iconoClase: 'view_in_ar',
      tecnologias: [
        { nombre: 'Three.js', iconoClase: ICONO('threedotjs'), tamano: 55 },
        { nombre: 'Unity', iconoClase: 'logos/unityLogo.webp', tamano: 70 },
        { nombre: 'WebGL', iconoClase: 'logos/webglLogo.webp', tamano: 50 },
        { nombre: 'Rust', iconoClase: ICONO('rust'), tamano: 55 },
        { nombre: 'Python', iconoClase: 'logos/pythonLogo.webp', tamano: 70 },
        { nombre: 'Android Studio', iconoClase: 'logos/androidLogo.webp', tamano: 60 },
      ],
    },
    {
      nombre: 'Testing y APIs',
      iconoClase: 'bug_report',
      tecnologias: [
        { nombre: 'Jest', iconoClase: ICONO('jest'), tamano: 55 },
        { nombre: 'Vitest', iconoClase: ICONO('vitest'), tamano: 55 },
        { nombre: 'JUnit', iconoClase: ICONO('junit5'), tamano: 55 },
        { nombre: 'Postman', iconoClase: 'logos/postmanLogo.svg', tamano: 70 },
        { nombre: 'Swagger', iconoClase: ICONO('swagger'), tamano: 55 },
      ],
    },
    {
      nombre: 'Herramientas y diseño',
      iconoClase: 'construction',
      tecnologias: [
        { nombre: 'Git', iconoClase: 'logos/gitLogo.webp', tamano: 70 },
        { nombre: 'GitHub', iconoClase: 'logos/githubLogo.webp', tamano: 70 },
        { nombre: 'GitLab CI', iconoClase: 'logos/gitlabLogo.webp', tamano: 60 },
        { nombre: 'Docker', iconoClase: 'logos/dockerLogo.webp', tamano: 70 },
        { nombre: 'Figma', iconoClase: ICONO('figma'), tamano: 45 },
        { nombre: 'WordPress', iconoClase: 'logos/wordpressLogo.webp', tamano: 50 },
        { nombre: 'Bricks 2.0', iconoClase: 'logos/bricksLogo.webp', tamano: 100 },
        { nombre: 'Google Analytics', iconoClase: 'logos/googleAnaliticsLogo.webp', tamano: 50 },
        { nombre: 'Asana', iconoClase: 'logos/asanaLogo.webp', tamano: 60 },
      ],
    },
  ];

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {}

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

  seleccionarSeccion(index: number) {
    if (this.seccionActiva() === index) return;

    this.seccionActiva.set(index);
    this.isAnimating.set(true);
  }

  finalizarAnimacion() {
    this.isAnimating.set(false);
  }
}
