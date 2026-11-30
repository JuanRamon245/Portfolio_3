import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VisorService } from './visor.service';

@Component({
  selector: 'app-visor',
  standalone: true,
  imports: [],
  templateUrl: './visor.html',
  styleUrl: './visor.scss',
})
export class Visor {
  private readonly visor = inject(VisorService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly esNavegador = isPlatformBrowser(inject(PLATFORM_ID));

  readonly contenido = this.visor.contenido;
  readonly indice = signal(0);

  private readonly botonCerrar = viewChild<ElementRef<HTMLButtonElement>>('botonCerrar');
  private readonly zonaScroll = viewChild<ElementRef<HTMLElement>>('zonaScroll');
  private focoPrevio: HTMLElement | null = null;

  readonly pdfSeguro = computed<SafeResourceUrl | null>(() => {
    const c = this.contenido();
    return c?.tipo === 'pdf'
      ? this.sanitizer.bypassSecurityTrustResourceUrl(`${c.url}#view=FitH`)
      : null;
  });

  readonly imagenes = computed(() => {
    const c = this.contenido();
    return c?.tipo === 'imagenes' ? c.imagenes : [];
  });

  readonly imagenActual = computed(() => this.imagenes()[this.indice()] ?? null);

  constructor() {
    effect(() => {
      const abierto = this.contenido() !== null;
      if (!this.esNavegador) return;

      document.body.style.overflow = abierto ? 'hidden' : '';

      if (abierto) {
        this.focoPrevio = document.activeElement as HTMLElement | null;
        this.indice.set(0);
        queueMicrotask(() => this.botonCerrar()?.nativeElement.focus());
      } else {
        this.focoPrevio?.focus?.();
        this.focoPrevio = null;
      }
    });
  }

  cerrar() {
    this.visor.cerrar();
  }

  anterior() {
    const n = this.imagenes().length;
    this.irA((this.indice() - 1 + n) % n);
  }

  siguiente() {
    this.irA((this.indice() + 1) % this.imagenes().length);
  }

  irA(i: number) {
    this.indice.set(i);
    this.zonaScroll()?.nativeElement.scrollTo({ top: 0 });
  }

  /**
   * Las capturas de móvil (estrechas) se muestran con ancho de teléfono y centradas.
   * Las de webs de escritorio, aunque sean de página completa y muy altas, ocupan todo el ancho.
   */
  esVertical(img: HTMLImageElement) {
    img.classList.toggle('vertical', img.naturalWidth < 1000);
  }

  @HostListener('document:keydown', ['$event'])
  teclado(e: KeyboardEvent) {
    if (!this.contenido()) return;
    if (e.key === 'Escape') this.cerrar();
    else if (this.imagenes().length > 1 && e.key === 'ArrowRight') this.siguiente();
    else if (this.imagenes().length > 1 && e.key === 'ArrowLeft') this.anterior();
  }
}
