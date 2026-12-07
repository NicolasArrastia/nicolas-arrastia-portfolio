import {
  BeatEmUpGame,
  TodoApp,
  JsonTable,
  WebPortfolio,
  Liteflix,
  RepuestosRyO,
  GuessWho,
  Mythbound,
} from "@/assets/img";
import {
  Next,
  React,
  Sass,
  Tailwind,
  HTML as HTML5,
  Javascript,
  Typescript,
  NodeJS,
} from "@/assets/svg";
import { Languages } from "@/lang";
import { StaticImageData } from "next/image";

enum SkillsIconsEnum {
  REACT = React,
  TAILWIND = Tailwind,
  NEXT = Next,
  SASS = Sass,
  HTML = HTML5,
  JAVASCRIPT = Javascript,
  TYPESCRIPT = Typescript,
  NODE = NodeJS,
}

export type ProjectData = {
  title: string;
  image: StaticImageData;
  url: string;
  github?: string;
  info: Record<Languages, string>; // todo make this a type
  technologies: SkillsIconsEnum[];
  date?: Date;
  isInProgress?: boolean;
};

export const PROJECTS: ProjectData[] = [
  {
    title: "Mythbound",
    image: Mythbound,
    url: "https://mythbound.vercel.app/",
    github: "https://github.com/NicolasArrastia/mythbound",
    info: {
      en: "A browser RPG I made for fun. You pick a class, explore zones and fight monsters in turn-based combat in online rooms. The Express server keeps those rooms in memory, so a restart wipes ongoing runs.",
      es: "Un RPG para navegador que hice por diversión. Elegís una clase, explorás zonas y peleás contra monstruos por turnos en salas online. El servidor en Express guarda esas salas en memoria, así que un reinicio borra las partidas en curso.",
    },
    technologies: [
      SkillsIconsEnum.REACT,
      SkillsIconsEnum.TAILWIND,
      SkillsIconsEnum.TYPESCRIPT,
      SkillsIconsEnum.NODE,
    ],
    date: new Date(2026, 11),
    isInProgress: true,
  },
  {
    title: "Guess Who",
    image: GuessWho,
    url: "https://guess-who-sable.vercel.app/",
    github: "https://github.com/NicolasArrastia/guess-who",
    info: {
      en: "A game I made for fun. The backend is hosted on Render, so the first request may take a while as the server wakes up.",
      es: "Un juego que hice por diversión. El backend está hospedado en Render, así que la primera petición puede tardar un poco mientras el servidor despierta.",
    },
    technologies: [SkillsIconsEnum.HTML, SkillsIconsEnum.JAVASCRIPT],
    date: new Date(2026, 9),
  },
  {
    title: "Repuestos RyO",
    image: RepuestosRyO,
    url: "https://repuestosryo.com.ar/",
    info: {
      en: "An e-commerce site I built for an auto parts business. It showcases the product catalog and lets customers get in touch to place their orders.",
      es: "Un sitio e-commerce que hice para un negocio de repuestos automotores. Muestra el catálogo de productos y permite a los clientes contactar para hacer sus pedidos.",
    },
    technologies: [SkillsIconsEnum.REACT, SkillsIconsEnum.TAILWIND],
    date: new Date(2025, 3),
  },
  {
    title: "Todo App",
    image: TodoApp,
    url: "https://next-todo-app-lovat.vercel.app/",
    github: "https://github.com/NicolasArrastia/next-todo-app",
    info: {
      en: "Just the classic todo app. You can add todos, groups and rename them.",
      es: "La clásica app de tareas. Podés agregar tareas, grupos y renombrarlos",
    },
    technologies: [SkillsIconsEnum.NEXT, SkillsIconsEnum.TAILWIND],
    date: new Date(2024, 3),
  },
  {
    title: "Liteflix",
    url: "https://liteflix-styled.vercel.app/",
    image: Liteflix,
    github: "https://github.com/NicolasArrastia/liteflix",
    info: {
      en: "This was my test project to join Litebox. It was a replica of Netflix made on figma that I had to replicate on code.",
      es: "Este fue un proyecto de prueba para unirme a Litebox. Era una replica de Netflix hecho en figma que tuve que replicar en código",
    },
    technologies: [SkillsIconsEnum.REACT, SkillsIconsEnum.SASS],
    date: new Date(2021, 9),
  },
  {
    title: "Web Portfolio",
    url: "https://nicolas-arrastia-portfolio.vercel.app/",
    github: "https://github.com/NicolasArrastia/nicolas-arrastia-portfolio",
    image: WebPortfolio,
    info: {
      en: "I had to include it. It's this same portfolio.",
      es: "Tenía que incluirlo, es este mismo portfolio",
    },
    technologies: [SkillsIconsEnum.NEXT, SkillsIconsEnum.TAILWIND],
    date: new Date(2024, 3),
  },
  {
    title: "Canvas Game",
    url: "https://canvas-beat-em-up-game.vercel.app/",
    github: "https://github.com/NicolasArrastia/canvas-beat-em-up-game",
    info: {
      en: "This was my first attempt of a videogame made with vanilla javascript. It was very fun. It's far from perfect, the enemies are not very smart, but I learned a lot in the process.",
      es: "Este fue mi primer intento de crear un videojuego con vanilla javascript. Fue divertido. Está lejos de ser perfecto, los enemigos no son inteligentes, pero aprendí mucho en el proceso",
    },
    image: BeatEmUpGame,
    technologies: [SkillsIconsEnum.HTML, SkillsIconsEnum.JAVASCRIPT],
    date: new Date(2023, 5),
  },
  {
    title: "Json Table",
    url: "https://json-table-five.vercel.app/",
    github: "https://github.com/NicolasArrastia/json-table",
    info: {
      en: "This is a project that I am doing for visualizing json arrays in a table, to filter and search for specific data. I started making this when starting doing web scraping projects with selenium and I had the needed to watch the extracted data.",
      es: "Este es un proyecto que estoy haciendo para visualizar listas de json en una tabla, para filtrar y buscar data específica. Empecé con este projecto cuando comencé a hacer projectos de web scraping con selenium y tenía la necesidad de ver la data extraida",
    },
    image: JsonTable,
    technologies: [
      SkillsIconsEnum.NEXT,
      SkillsIconsEnum.TAILWIND,
      SkillsIconsEnum.TYPESCRIPT,
    ],
    date: new Date(2023, 4),
    isInProgress: true,
  },
];
