export type ClienteSiteData = {
  nombre: string;
  tagline?: string;
  subtitulo?: string;
  servicio: string;
  whatsapp: string;
  direccion: string;
  horario?: string;
  heroImg?: string;
  diferenciador?: string;
  servicios: Array<{
    nombre: string;
    precio: string;
    descripcion?: string;
  }>;
  faq?: Array<{
    pregunta: string;
    respuesta: string;
  }>;
  perfil?: {
    nombre: string;
    foto?: string;
    bio?: string;
    credenciales?: string[];
  };
  galeria?: string[];
  estrellas?: number;
  resenas?: number;
};
