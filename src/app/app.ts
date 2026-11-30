import { Tecnologies } from './components/tecnologies/tecnologies';
import { Proyect } from './components/proyect/proyect';
import { Landing } from './components/landing/landing';
import { History } from './components/history/history';
import { Contacts } from './components/contacts/contacts';
import { Navbar } from './shared/navbar/navbar';
import { Visor } from './shared/visor/visor';
import { VisorService } from './shared/visor/visor.service';
import { afterNextRender, Component, effect, inject, signal } from '@angular/core';
import Lenis from 'lenis';

@Component({
  selector: 'app-root',
  imports: [Tecnologies, Proyect, Landing, History, Contacts, Navbar, Visor],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Portfolio_3');
  private readonly visor = inject(VisorService);
  private readonly lenis = signal<Lenis | null>(null);

  constructor() {
    // Con el visor abierto, la página de fondo no debe desplazarse.
    effect(() => {
      const lenis = this.lenis();
      if (!lenis) return;
      if (this.visor.contenido()) lenis.stop();
      else lenis.start();
    });

    afterNextRender(() => {
      if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
      }

      const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !reducirMovimiento,
      });
      this.lenis.set(lenis);

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      const links = document.querySelectorAll('.nav-link, .mobile-link');

      links.forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();

          const targetId = link.getAttribute('href');
          if (targetId) {
            const targetElement = document.querySelector(targetId) as HTMLElement;

            if (targetElement) {
              lenis.scrollTo(targetElement, {
                immediate: reducirMovimiento,
                duration: 1.4,
              });
            }
          }
        });
      });
    });
  }
}
