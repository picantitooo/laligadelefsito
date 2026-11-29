export type AnnouncementCategory =
  | "reglamento"
  | "actualizacion"
  | "evento"
  | "comunicado"
  | "resultados";

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: AnnouncementCategory;
  summary: string;
  content: string[];
  author?: string;
  image?: string;
  featured?: boolean;
  pinned?: boolean;
}

export const anuncios: Announcement[] = [
  {
    id: "penalizacion-por-abandono",
    title: "Nueva penalización por abandono de partidas",
    date: "2026-11-29",
    category: "reglamento",

    summary:
      "Se actualiza el sistema de clasificación para proteger a los jugadores afectados por el abandono de un compañero.",

    content: [
      "A partir de la implementación de esta regla, los jugadores que abandonen injustificadamente una partida recibirán una penalización especial en su clasificación individual.",

      "El jugador que abandone asumirá la totalidad de los puntos Elo que hubiera perdido su equipo.",

      "Los compañeros afectados por el abandono no recibirán ninguna reducción de Elo.",

      "Los integrantes del equipo ganador recibirán los puntos correspondientes a su victoria con normalidad.",

      "Esta medida busca promover el compromiso competitivo y garantizar una clasificación más justa para todos los participantes."
    ],

    author: "Administración de la liga",
    image: "../../public/images/anuncios/ragequit.png",
    featured: true,
    pinned: true,
  },
    {
    id: "bienvenida-anuncios",
    title: "Bienvenidos a la sección de anuncios",
    date: "2026-11-28",
    category: "comunicado",

    summary:
        "La Liga del Lefsito cuenta con un nuevo espacio dedicado a las noticias y novedades de la comunidad.",

    content: [
        "Presentamos oficialmente la sección de anuncios de La Liga del Lefsito.",

        "En este espacio se publicarán las actualizaciones del sistema competitivo, cambios en el reglamento, eventos, resultados y demás comunicados de interés para los participantes.",

        "Mantente informado sobre las novedades de la liga."
    ],

    author: "Administración de la liga",
    image: "../../public/images/anuncios/bienvenida.png",
    },
];