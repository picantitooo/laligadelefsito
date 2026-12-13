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
    date: "2026-11-28",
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
    image: "images/anuncios/ragequit.png",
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
    image: "images/anuncios/bienvenida.png",
    },

    {
  id: "nuevo-sistema-matchmaking",
  title: "Implementación del nuevo sistema de matchmaking",
  date: "2026-11-29",
  category: "actualizacion",

  summary:
    "La Liga del Lefsito incorpora un nuevo sistema de matchmaking para promover enfrentamientos más equilibrados, justos y competitivos.",

  content: [
    "Se comunica a todos los participantes de La Liga del Lefsito que se ha implementado un nuevo sistema de matchmaking para la conformación de los equipos durante las partidas.",

    "Esta medida tiene como principal objetivo procurar una mayor igualdad en el nivel de los jugadores por equipo, buscando enfrentamientos más equilibrados y competitivos.",

    "Con este nuevo sistema, se pretende evitar diferencias desproporcionadas entre los equipos, promoviendo un entorno donde todos los participantes tengan oportunidades justas de competir y demostrar sus habilidades.",

    "La implementación de este sistema forma parte del compromiso de la administración con el juego limpio, la competitividad y la integridad de la liga.",

    "¡Que gane el mejor equipo y no el equipo más desbalanceado!"
  ],

  author: "Administración de la liga",
  image: "images/anuncios/matchmaking.png",
  featured: true,
  pinned: true,
},

{
  id: "rivales-pero-no-enemigos",
  title: "Rivales, pero no enemigos",
  date: "2026-12-13",
  category: "comunicado",

  summary:
    "La Liga del Lefsito hace un llamado a la calma, el respeto y la convivencia pacífica con motivo de la final de vuelta entre Alianza Lima y Universitario de Deportes.",

  content: [
    "Con motivo de la final de vuelta del clásico entre Alianza Lima y Universitario de Deportes, La Liga del Lefsito invita a todos los integrantes de nuestra comunidad a vivir este encuentro con pasión, respeto y responsabilidad.",

    "La rivalidad deportiva no debe convertirse en un motivo de enfrentamiento, violencia, insultos ni agresiones físicas o verbales entre los hinchas de ambos equipos.",

    "Independientemente del resultado, recordemos que por encima de nuestros colores están la amistad, el compañerismo y el respeto mutuo.",

    "Exhortamos a nuestra comunidad a mantener la calma, evitar provocaciones y rechazar cualquier acto de violencia antes, durante y después del encuentro.",

    "Somos rivales durante el partido, pero nunca enemigos fuera de él.",

    "¡Que gane el fútbol y que prevalezca la amistad!"
  ],

  author: "Administración de la liga",
  image: "images/anuncios/anuncio_clasico.png",
  featured: true,
  pinned: true,
},
];