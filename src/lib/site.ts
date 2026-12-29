export const SITE_DOMAIN = "MiHamaca.top";
export const SITE_NAME = "MiHamaca";
export const SITE_URL = "https://mihamaca.top";
export const SITE_TAGLINE =
  "Guía de Hamacas, Sillas Colgantes, Soportes y Camping en Español";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-29";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  heroStat: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "hamacas-con-soporte",
    name: "Hamacas con Soporte y Estructuras",
    shortName: "Con Soporte",
    tagline: "Combos de acero y madera curvada listos sin taladrar paredes ni árboles.",
    description:
      "Comparativas técnicas de hamacas dobles con soporte metálico desmontable o madera laminada tratada (Vivere UHSDO9, Songmics GDC102, La Siesta Nautico y Canoa, Amazonas Apollo y Sumo, Sunnydaze, Outsunny y Best Choice Products) junto con guías de espacio libre y estabilidad.",
    icon: "🪵",
    accent: "#c8101a",
    heroStat: "Huella 260–380 cm · 180–300 kg",
  },
  {
    id: "hamacas-colgantes-clasicas",
    name: "Hamacas Colgantes Clásicas y con Barra",
    shortName: "Clásicas y Barra",
    tagline: "Tejidos brasileños, colombianos, mayas e impermeables para jardín y terraza.",
    description:
      "Análisis en profundidad de hamacas colgantes tradicionales sin barra y estilo americano con barra separadora de madera (La Siesta Modesta, Carolina, Brisa y Alabama; Amazonas Barbados, Palacio, Salsa y Gigante; Tropilex, Songmics GDC15 y Fatboy Headdemock).",
    icon: "🧵",
    accent: "#7a4a00",
    heroStat: "Algodón GOTS · HamacTex · EllTex",
  },
  {
    id: "sillas-colgantes",
    name: "Sillas Colgantes, Sillones Huevo y Nidos",
    shortName: "Sillas Colgantes",
    tagline: "Confort vertical para terrazas pequeñas, salones, balcones y porches.",
    description:
      "Guías y comparativas de sillas hamaca brasileñas de algodón, loungers XL para estirar las piernas, macramé boho y sillas huevo de ratán PE con soporte (La Siesta Domingo y Habana, Amazonas Brasil y Globo, Songmics GAC002, Chihee, Y-STOP, Outsunny, Blumfeldt y Cacoon).",
    icon: "🪑",
    accent: "#0a2a9c",
    heroStat: "1 punto de anclaje · 120–160 kg",
  },
  {
    id: "hamacas-camping-mosquitera",
    name: "Hamacas de Camping, Ultraligeras y con Mosquitera",
    shortName: "Camping y Vivac",
    tagline: "Nailon paracaídas 210T/40D, mosquiteras integradas y sistemas bushcraft.",
    description:
      "Pruebas técnicas de hamacas de senderismo, bikepacking y vivac en bosque (ENO DoubleNest, JungleNest y Sub6; Wise Owl DoubleOwl; Ticket to the Moon Original y Lightest; DD Frontline; Hennessy Expedition Asym Zip; Kammok Roo y Mantis; Amazonas Mosquito-Traveller; La Siesta Colibri y OneTigris).",
    icon: "⛺",
    accent: "#1f5f3b",
    heroStat: "165 g – 950 g · Nailon Ripstop",
  },
  {
    id: "tarps-aislantes-lluvia",
    name: "Toldos Tarp, Underquilts y Protección Térmica",
    shortName: "Tarps y Aislantes",
    tagline: "Refugio antilluvia PU 3000 mm y edredones inferiores contra el frío nocturno.",
    description:
      "Todo lo necesario para dormir seco y caliente en hamaca en 3 y 4 estaciones: toldos tarp (DD Tarp 3x3, ENO ProFly, Wise Owl Rain Fly, Unigear), underquilts térmicos (OneTigris Night Protector, DD Underblanket, ENO Vulcan, Wise Owl), mosquiteras 360° y fundas impermeables de patio.",
    icon: "🌧️",
    accent: "#0a2a9c",
    heroStat: "PU 3000–5000 mm · Anti-CBS",
  },
  {
    id: "anclajes-correas-accesorios",
    name: "Anclajes, Correas Tree Straps y Herrajes",
    shortName: "Anclajes y Correas",
    tagline: "Fijación segura en hormigón, ladrillo, vigas de madera y troncos sin dañar corteza.",
    description:
      "Comparativas y física de instalación de kits de pared y techo (La Siesta CasaMount, Amazonas Power Hook 360°, BeneLabel Inox 304), correas daisy-chain para árboles (ENO Atlas, La Siesta TreeMount, Wise Owl Tree Straps), muelles amortiguadores Amazonas Sono y mosquetones 25 kN.",
    icon: "⛓️",
    accent: "#100d0c",
    heroStat: "Ángulo 30° · Inox 304 · 25 kN",
  },
  {
    id: "hamacas-interior-hogar-infantil",
    name: "Hamacas de Interior, Dormitorio, Playa e Infantiles",
    shortName: "Interior e Infantil",
    tagline: "Rincones de lectura, balcones urbanos, nidos sensoriales y hamacas portátiles de playa.",
    description:
      "Selecciones y guías de espacio para instalar hamacas en dormitorios y pisos pequeños, hamacas boho con flecos de macramé, nidos colgantes infantiles certificados TÜV (La Siesta Joki, Outree sensorial), cunas colgantes de bebé (Amazonas Koala) y hamacas portátiles para playa y piscina.",
    icon: "🏡",
    accent: "#7a4a00",
    heroStat: "Balcón · Dormitorio · Infantil TÜV",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
