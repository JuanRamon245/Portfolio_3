export class LinkTecnologia {
  url: string;
  iconoClase: string;
  /** Enlace que existe pero no se quiere mostrar: se pinta opaco y sin acción. */
  deshabilitado?: boolean;

  constructor(url: string, iconoClase: string) {
    this.url = url;
    this.iconoClase = iconoClase;
  }
}
