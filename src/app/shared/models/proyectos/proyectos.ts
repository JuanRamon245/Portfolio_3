import { IconoTecnologia } from '../icono-tecnologia/icono-tecnologia';
import { LinkTecnologia } from '../link-tecnologia/link-tecnologia';

export class Proyectos {
  titulo: string;
  iconoPrincipal: string;
  contenido: string[];
  tecnologias: IconoTecnologia[];
  enlaces: LinkTecnologia[];
  /** Capturas del proyecto (rutas dentro de public/) que se ven en el visor. */
  imagenes?: string[];

  constructor(
    titulo: string,
    iconoPrincipal: string,
    contenido: string[],
    tecnologias: IconoTecnologia[],
    enlaces: LinkTecnologia[],
  ) {
    this.titulo = titulo;
    this.iconoPrincipal = iconoPrincipal;
    this.contenido = contenido;
    this.tecnologias = tecnologias;
    this.enlaces = enlaces;
  }
}
