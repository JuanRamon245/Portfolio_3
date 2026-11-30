import { Injectable, signal } from '@angular/core';

export type ContenidoVisor =
  | { tipo: 'pdf'; titulo: string; url: string }
  | { tipo: 'imagenes'; titulo: string; imagenes: string[] };

/** Estado del modal visor: un único modal para toda la web (PDFs y capturas). */
@Injectable({ providedIn: 'root' })
export class VisorService {
  readonly contenido = signal<ContenidoVisor | null>(null);

  abrirPdf(url: string, titulo: string) {
    this.contenido.set({ tipo: 'pdf', titulo, url });
  }

  abrirImagenes(imagenes: string[], titulo: string) {
    if (!imagenes.length) return;
    this.contenido.set({ tipo: 'imagenes', titulo, imagenes });
  }

  cerrar() {
    this.contenido.set(null);
  }
}
