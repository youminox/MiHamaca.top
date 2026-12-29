export type EnvironmentKey =
  | "jardin-arboles"
  | "terraza-soporte"
  | "balcon-estrecho"
  | "dormitorio-salon"
  | "camping-ligero"
  | "vivac-mosquitos"
  | "playa-viaje";

export type MountTypeKey = "soporte" | "dos-puntos" | "un-punto-techo";

export type FabricPrefKey =
  | "algodon-organico"
  | "exterior-impermeable"
  | "red-fresca"
  | "paracaidas-ligero"
  | "barra-separadora";

export interface HammockModelPreset {
  id: string;
  name: string;
  brand: string;
  categoryLabel: string;
  environments: EnvironmentKey[];
  mountType: MountTypeKey;
  fabricPref: FabricPrefKey[];
  capacityKg: number;
  persons: "1 persona" | "2 personas" | "Familiar XL" | "Infantil";
  minSpaceCm: number;
  totalLengthCm: number;
  bedWidthCm: number;
  material: string;
  weatherproof: boolean;
  priceTier: string;
  highlight: string;
  queryES: string;
  queryUS: string;
  reviewSlug: string;
}

export const HAMMOCK_SELECTOR_MODELS: HammockModelPreset[] = [
  {
    id: "vivere-uhsdo9",
    name: "Vivere UHSDO9 Combo Doble + Soporte de Acero",
    brand: "Vivere",
    categoryLabel: "Con Soporte Metálico",
    environments: ["terraza-soporte", "jardin-arboles", "dormitorio-salon"],
    mountType: "soporte",
    fabricPref: ["algodon-organico"],
    capacityKg: 204,
    persons: "2 personas",
    minSpaceCm: 280,
    totalLengthCm: 280,
    bedWidthCm: 160,
    material: "100% Algodón tupido + acero tubular 9 pies",
    weatherproof: false,
    priceTier: "120–155 € / USD",
    highlight: "Montaje sin herramientas en 5 min y el combo autoportante más vendido en Amazon.",
    queryES: "Vivere UHSDO9 hamaca doble soporte acero",
    queryUS: "Vivere UHSDO9 double cotton hammock steel stand",
    reviewSlug: "vivere-uhsdo9-analisis-opiniones",
  },
  {
    id: "songmics-gdc102",
    name: "Songmics GDC102 Hamaca Doble con Soporte",
    brand: "Songmics",
    categoryLabel: "Con Soporte Calidad-Precio",
    environments: ["terraza-soporte", "jardin-arboles"],
    mountType: "soporte",
    fabricPref: ["algodon-organico", "exterior-impermeable"],
    capacityKg: 240,
    persons: "2 personas",
    minSpaceCm: 295,
    totalLengthCm: 300,
    bedWidthCm: 150,
    material: "Algodón-poliéster 380 g/m² + soporte acero",
    weatherproof: true,
    priceTier: "85–115 € / USD",
    highlight: "Excelente carga declarada (240 kg) y altura regulable en 5 posiciones a precio contenido.",
    queryES: "Songmics hamaca doble con soporte metalico",
    queryUS: "Songmics double hammock with metal stand",
    reviewSlug: "songmics-gdc102-hamaca-con-soporte-analisis",
  },
  {
    id: "best-choice-stand",
    name: "Best Choice Products Double Hammock with Steel Stand",
    brand: "Best Choice Products",
    categoryLabel: "Con Soporte y Bolsa",
    environments: ["terraza-soporte", "playa-viaje", "jardin-arboles"],
    mountType: "soporte",
    fabricPref: ["algodon-organico"],
    capacityKg: 204,
    persons: "2 personas",
    minSpaceCm: 290,
    totalLengthCm: 290,
    bedWidthCm: 152,
    material: "Algodón suave + soporte acero ahorraespacio",
    weatherproof: false,
    priceTier: "75–105 € / USD",
    highlight: "Incluye bolsa de transporte con correa y estructura compacta de 9 pies.",
    queryES: "Best Choice Products hamaca doble con soporte",
    queryUS: "Best Choice Products double hammock steel stand",
    reviewSlug: "best-choice-products-double-hammock-stand-analisis",
  },
  {
    id: "outsunny-madera-toldo",
    name: "Outsunny Hamaca con Soporte de Madera Curvada y Toldo",
    brand: "Outsunny",
    categoryLabel: "Soporte Madera + Parasol",
    environments: ["terraza-soporte", "jardin-arboles"],
    mountType: "soporte",
    fabricPref: ["exterior-impermeable", "barra-separadora"],
    capacityKg: 180,
    persons: "2 personas",
    minSpaceCm: 390,
    totalLengthCm: 400,
    bedWidthCm: 145,
    material: "Alerce laminado tratado + lona poliéster UV",
    weatherproof: true,
    priceTier: "210–290 € / USD",
    highlight: "Estética de jardín de lujo con sombra integrada para zonas sin árboles.",
    queryES: "Outsunny hamaca soporte madera toldo parasol",
    queryUS: "Outsunny wooden arc hammock stand canopy",
    reviewSlug: "outsunny-hamaca-soporte-madera-toldo-analisis",
  },
  {
    id: "la-siesta-brisa",
    name: "La Siesta Brisa Kingsize (Exterior HamacTex)",
    brand: "La Siesta",
    categoryLabel: "Clásica Impermeable Exterior",
    environments: ["jardin-arboles", "terraza-soporte", "playa-viaje"],
    mountType: "dos-puntos",
    fabricPref: ["exterior-impermeable"],
    capacityKg: 200,
    persons: "Familiar XL",
    minSpaceCm: 360,
    totalLengthCm: 400,
    bedWidthCm: 180,
    material: "Polipropileno HamacTex resistente UV y lluvia",
    weatherproof: true,
    priceTier: "110–145 € / USD",
    highlight: "Tacto similar al algodón pero seca en minutos tras la lluvia y no pierde color al sol.",
    queryES: "La Siesta Brisa hamaca exterior impermeable",
    queryUS: "La Siesta Brisa weatherproof hammock",
    reviewSlug: "la-siesta-brisa-analisis-opiniones",
  },
  {
    id: "la-siesta-modesta",
    name: "La Siesta Modesta (Algodón Orgánico GOTS)",
    brand: "La Siesta",
    categoryLabel: "Algodón Orgánico Interior/Porche",
    environments: ["dormitorio-salon", "jardin-arboles"],
    mountType: "dos-puntos",
    fabricPref: ["algodon-organico"],
    capacityKg: 160,
    persons: "2 personas",
    minSpaceCm: 310,
    totalLengthCm: 350,
    bedWidthCm: 160,
    material: "100% Algodón orgánico certificado GOTS sin teñir",
    weatherproof: false,
    priceTier: "85–115 € / USD",
    highlight: "Hipoalergénica, con 74 cordones de suspensión para reparto ergonómico de la espalda.",
    queryES: "La Siesta Modesta hamaca algodon organico",
    queryUS: "La Siesta Modesta organic cotton hammock",
    reviewSlug: "la-siesta-modesta-analisis-opiniones",
  },
  {
    id: "amazonas-barbados",
    name: "Amazonas Barbados (Brasileña Doble XL 400 g/m²)",
    brand: "Amazonas",
    categoryLabel: "Brasileña Algodón Grueso",
    environments: ["jardin-arboles", "dormitorio-salon", "terraza-soporte"],
    mountType: "dos-puntos",
    fabricPref: ["algodon-organico"],
    capacityKg: 200,
    persons: "2 personas",
    minSpaceCm: 310,
    totalLengthCm: 340,
    bedWidthCm: 150,
    material: "Algodón brasileño reciclado 400 g/m²",
    weatherproof: false,
    priceTier: "75–98 € / USD",
    highlight: "Tejido excepcionalmente grueso y envolvente, líder en durabilidad en jardín cubierto.",
    queryES: "Amazonas Barbados hamaca doble algodon",
    queryUS: "Amazonas Barbados Brazilian double hammock",
    reviewSlug: "amazonas-barbados-analisis-opiniones",
  },
  {
    id: "songmics-gdc15",
    name: "Songmics GDC15 (300 kg + Correas y Mosquetones)",
    brand: "Songmics",
    categoryLabel: "Alta Carga 300 kg",
    environments: ["jardin-arboles", "dormitorio-salon", "playa-viaje"],
    mountType: "dos-puntos",
    fabricPref: ["algodon-organico", "exterior-impermeable"],
    capacityKg: 300,
    persons: "Familiar XL",
    minSpaceCm: 290,
    totalLengthCm: 320,
    bedWidthCm: 150,
    material: "Algodón-poliéster 380 g/m² + correas 210 cm",
    weatherproof: true,
    priceTier: "35–48 € / USD",
    highlight: "Imbatible por relación resistencia-precio: soporta 300 kg e incluye correas de serie.",
    queryES: "Songmics GDC15 hamaca doble 300 kg",
    queryUS: "Songmics GDC15 double hammock 660 lbs",
    reviewSlug: "songmics-gdc15-analisis-opiniones",
  },
  {
    id: "tropilex-mexicana",
    name: "Tropilex Hamaca Mexicana Tejida a Mano",
    brand: "Tropilex",
    categoryLabel: "Red Transpirable Calor Extremo",
    environments: ["jardin-arboles", "dormitorio-salon", "playa-viaje"],
    mountType: "dos-puntos",
    fabricPref: ["red-fresca"],
    capacityKg: 200,
    persons: "2 personas",
    minSpaceCm: 340,
    totalLengthCm: 390,
    bedWidthCm: 180,
    material: "Cientos de hilos de algodón tejidos a mano en malla",
    weatherproof: false,
    priceTier: "95–130 € / USD",
    highlight: "Máxima ventilación en olas de calor: el aire circula 360° sin marcar la piel.",
    queryES: "Tropilex hamaca mexicana tejida a mano",
    queryUS: "Tropilex Mexican handwoven mesh hammock",
    reviewSlug: "tropilex-hamaca-mexicana-tejida-analisis",
  },
  {
    id: "la-siesta-alabama",
    name: "La Siesta Alabama Kingsize (Con Barra y Almohada)",
    brand: "La Siesta",
    categoryLabel: "Con Barra Americana",
    environments: ["jardin-arboles", "terraza-soporte"],
    mountType: "dos-puntos",
    fabricPref: ["barra-separadora", "exterior-impermeable"],
    capacityKg: 160,
    persons: "2 personas",
    minSpaceCm: 380,
    totalLengthCm: 400,
    bedWidthCm: 140,
    material: "Acolchado HamacTex exterior + barra madera FSC",
    weatherproof: true,
    priceTier: "195–240 € / USD",
    highlight: "Superficie abierta y acolchada con almohada desmontable ideal para tomar el sol.",
    queryES: "La Siesta Alabama kingsize hamaca con barra",
    queryUS: "La Siesta Alabama kingsize spreader bar hammock",
    reviewSlug: "la-siesta-alabama-kingsize-analisis",
  },
  {
    id: "la-siesta-domingo",
    name: "La Siesta Domingo (Silla Colgante Exterior HamacTex)",
    brand: "La Siesta",
    categoryLabel: "Silla Colgante 1 Punto",
    environments: ["balcon-estrecho", "terraza-soporte", "dormitorio-salon"],
    mountType: "un-punto-techo",
    fabricPref: ["exterior-impermeable"],
    capacityKg: 130,
    persons: "1 persona",
    minSpaceCm: 130,
    totalLengthCm: 160,
    bedWidthCm: 115,
    material: "HamacTex impermeable + barra bambú FSC + giratorio 360°",
    weatherproof: true,
    priceTier: "105–139 € / USD",
    highlight: "Cabe en balcones desde 1,30 m, incluye eslabón giratorio de acero y aguanta intemperie.",
    queryES: "La Siesta Domingo silla colgante exterior",
    queryUS: "La Siesta Domingo outdoor hammock chair",
    reviewSlug: "la-siesta-domingo-analisis-opiniones",
  },
  {
    id: "la-siesta-habana",
    name: "La Siesta Habana Lounger (Algodón Orgánico XL)",
    brand: "La Siesta",
    categoryLabel: "Silla Colgante XL Interior",
    environments: ["dormitorio-salon", "balcon-estrecho"],
    mountType: "un-punto-techo",
    fabricPref: ["algodon-organico"],
    capacityKg: 160,
    persons: "1 persona",
    minSpaceCm: 140,
    totalLengthCm: 210,
    bedWidthCm: 130,
    material: "Algodón orgánico GOTS + barra bambú 140 cm",
    weatherproof: false,
    priceTier: "145–175 € / USD",
    highlight: "Tela de 210 cm que permite estirar las piernas por completo como una hamaca vertical.",
    queryES: "La Siesta Habana silla colgante lounger",
    queryUS: "La Siesta Habana organic lounger hammock chair",
    reviewSlug: "la-siesta-habana-lounger-analisis",
  },
  {
    id: "songmics-gac002",
    name: "Songmics GAC002 Silla Colgante con 2 Cojines",
    brand: "Songmics",
    categoryLabel: "Silla Colgante Económica",
    environments: ["balcon-estrecho", "dormitorio-salon"],
    mountType: "un-punto-techo",
    fabricPref: ["algodon-organico"],
    capacityKg: 150,
    persons: "1 persona",
    minSpaceCm: 120,
    totalLengthCm: 150,
    bedWidthCm: 100,
    material: "Algodón-poliéster 320 g/m² + cadena y mosquetón",
    weatherproof: false,
    priceTier: "36–49 € / USD",
    highlight: "Solución económica y completa para rincones de lectura o balcones urbanos estrechos.",
    queryES: "Songmics silla colgante con cojines 150 kg",
    queryUS: "Songmics hanging hammock chair cushions 330 lbs",
    reviewSlug: "songmics-gac002-silla-colgante-analisis",
  },
  {
    id: "outsunny-huevo",
    name: "Outsunny Silla Huevo Colgante Plegable con Soporte",
    brand: "Outsunny",
    categoryLabel: "Silla Huevo con Soporte",
    environments: ["terraza-soporte", "balcon-estrecho", "dormitorio-salon"],
    mountType: "soporte",
    fabricPref: ["exterior-impermeable"],
    capacityKg: 120,
    persons: "1 persona",
    minSpaceCm: 125,
    totalLengthCm: 118,
    bedWidthCm: 100,
    material: "Ratán PE trenzado + acero pintado + cojines",
    weatherproof: true,
    priceTier: "170–230 € / USD",
    highlight: "Sin taladrar el techo: base circular estable y cesta plegable para guardar en invierno.",
    queryES: "Outsunny silla huevo colgante plegable soporte",
    queryUS: "Outsunny foldable egg hanging chair with stand",
    reviewSlug: "outsunny-silla-huevo-plegable-soporte-analisis",
  },
  {
    id: "eno-doublenest",
    name: "ENO DoubleNest (Nailon FreeWave Camping)",
    brand: "ENO",
    categoryLabel: "Camping y Viaje Referencia",
    environments: ["camping-ligero", "playa-viaje", "jardin-arboles"],
    mountType: "dos-puntos",
    fabricPref: ["paracaidas-ligero"],
    capacityKg: 181,
    persons: "2 personas",
    minSpaceCm: 300,
    totalLengthCm: 290,
    bedWidthCm: 192,
    material: "Nailon FreeWave 70D transpirable (538 g)",
    weatherproof: true,
    priceTier: "75–89 € / USD",
    highlight: "Referente mundial en hamacas recreativas y de trekking: se pliega al tamaño de un pomelo.",
    queryES: "ENO DoubleNest hamaca camping",
    queryUS: "ENO DoubleNest hammock",
    reviewSlug: "eno-doublenest-analisis-opiniones",
  },
  {
    id: "wise-owl-doubleowl",
    name: "Wise Owl DoubleOwl Camping (Con Correas Incluidas)",
    brand: "Wise Owl Outfitters",
    categoryLabel: "Camping Calidad-Precio",
    environments: ["camping-ligero", "playa-viaje"],
    mountType: "dos-puntos",
    fabricPref: ["paracaidas-ligero"],
    capacityKg: 227,
    persons: "2 personas",
    minSpaceCm: 300,
    totalLengthCm: 305,
    bedWidthCm: 198,
    material: "Nailon paracaídas 210T triple costura (680 g)",
    weatherproof: true,
    priceTier: "32–42 € / USD",
    highlight: "Incluye correas de árbol de 2,7 m y mosquetones de serie por la mitad de precio que ENO.",
    queryES: "Wise Owl Outfitters hamaca camping doble correas",
    queryUS: "Wise Owl Outfitters DoubleOwl camping hammock",
    reviewSlug: "wise-owl-doubleowl-analisis-opiniones",
  },
  {
    id: "dd-frontline",
    name: "DD Frontline Hammock (Mosquitera + Doble Capa)",
    brand: "DD Hammocks",
    categoryLabel: "Vivac y Bushcraft",
    environments: ["vivac-mosquitos", "camping-ligero"],
    mountType: "dos-puntos",
    fabricPref: ["paracaidas-ligero"],
    capacityKg: 125,
    persons: "1 persona",
    minSpaceCm: 310,
    totalLengthCm: 270,
    bedWidthCm: 140,
    material: "Poliéster transpirable doble fondo + malla ultrafina",
    weatherproof: true,
    priceTier: "69–85 € / USD",
    highlight: "Bolsillo inferior para meter esterilla aislante y arcos que separan la mosquitera de la cara.",
    queryES: "DD Frontline Hammock mosquitera",
    queryUS: "DD Hammocks Frontline hammock mosquito net",
    reviewSlug: "dd-frontline-hammock-analisis-opiniones",
  },
  {
    id: "amazonas-mosquito-traveller",
    name: "Amazonas Mosquito-Traveller (Ultraligera 450 g)",
    brand: "Amazonas",
    categoryLabel: "Trekking + Mosquitera",
    environments: ["vivac-mosquitos", "camping-ligero", "playa-viaje"],
    mountType: "dos-puntos",
    fabricPref: ["paracaidas-ligero"],
    capacityKg: 200,
    persons: "1 persona",
    minSpaceCm: 300,
    totalLengthCm: 275,
    bedWidthCm: 140,
    material: "Nailon Ripstop 210D reversible (450 g)",
    weatherproof: true,
    priceTier: "55–72 € / USD",
    highlight: "Ultraligera de 450 g con carga de 200 kg y uso reversible con o sin red antimosquitos.",
    queryES: "Amazonas Mosquito Traveller hamaca ultraligera",
    queryUS: "Amazonas Mosquito Traveller ultralight hammock",
    reviewSlug: "amazonas-mosquito-traveller-analisis",
  },
  {
    id: "ticket-to-the-moon-original",
    name: "Ticket to the Moon Original (Paracaídas Bali)",
    brand: "Ticket to the Moon",
    categoryLabel: "Paracaídas Artesanal",
    environments: ["camping-ligero", "playa-viaje", "jardin-arboles"],
    mountType: "dos-puntos",
    fabricPref: ["paracaidas-ligero"],
    capacityKg: 200,
    persons: "2 personas",
    minSpaceCm: 310,
    totalLengthCm: 320,
    bedWidthCm: 200,
    material: "Seda de paracaídas OEKO-TEX (600 g) + ganchos inox",
    weatherproof: true,
    priceTier: "55–68 € / USD",
    highlight: "320 cm de largo real para dormir plano en diagonal, secado exprés y 10 años de garantía.",
    queryES: "Ticket to the Moon Original hamaca",
    queryUS: "Ticket to the Moon Original parachute hammock",
    reviewSlug: "ticket-to-the-moon-original-analisis",
  },
  {
    id: "la-siesta-joki",
    name: "La Siesta Joki (Nido Colgante Infantil TÜV)",
    brand: "La Siesta",
    categoryLabel: "Infantil / Sensorial",
    environments: ["dormitorio-salon", "balcon-estrecho"],
    mountType: "un-punto-techo",
    fabricPref: ["algodon-organico"],
    capacityKg: 80,
    persons: "Infantil",
    minSpaceCm: 100,
    totalLengthCm: 150,
    bedWidthCm: 70,
    material: "Algodón orgánico + cojín acolchado + kit techo incluido",
    weatherproof: false,
    priceTier: "99–125 € / USD",
    highlight: "Certificado de seguridad TÜV Rheinland para niños de 3 a 10 años con anclaje inteligente.",
    queryES: "La Siesta Joki nido colgante infantil",
    queryUS: "La Siesta Joki kids hanging nest",
    reviewSlug: "la-siesta-joki-nido-colgante-infantil-analisis",
  },
];

export interface SelectorCalculation {
  recommendedMount: string;
  anchorHeightCm: number;
  maxHammockLengthCm: number;
  extensionCordEachSideCm: number;
  lateralForceKgf: number;
  safetyNote: string;
  matchedModels: HammockModelPreset[];
}

export function evaluateHammockSelection(params: {
  environment: EnvironmentKey;
  spaceLengthM: number;
  spaceWidthM: number;
  mountType: MountTypeKey;
  targetCapacityKg: number;
  userWeightKg: number;
  fabricPref: FabricPrefKey;
}): SelectorCalculation {
  const spaceCm = Math.round(params.spaceLengthM * 100);
  const lateralForceKgf = Math.round(params.userWeightKg); // F = W / (2 * sin(30deg)) = W

  let anchorHeightCm = Math.round(Math.min(240, Math.max(130, spaceCm * 0.5)));
  let maxHammockLengthCm = Math.round(spaceCm / 0.87);
  let extensionCordEachSideCm = 0;
  let recommendedMount = "Dos puntos de anclaje a 30° de caída (pared, viga o árboles)";
  let safetyNote = `Con ${params.userWeightKg} kg sobre la tela a 30°, cada anclaje soporta ~${lateralForceKgf} kgf de tracción diagonal. Usa tacos de expansión en hormigón o taco químico en ladrillo hueco.`;

  if (params.mountType === "un-punto-techo" || spaceCm < 245) {
    recommendedMount =
      spaceCm < 245
        ? "Silla colgante de 1 punto de techo o silla huevo con soporte (espacio < 2,45 m)"
        : "Anclaje de techo de 1 punto con rodamiento giratorio 360°";
    anchorHeightCm = Math.max(200, Math.min(260, Math.round(spaceCm * 0.95)));
    maxHammockLengthCm = Math.min(160, spaceCm);
    safetyNote = `Tu espacio libre (${params.spaceLengthM.toFixed(1)} m) es perfecto para una silla colgante vertical (1 solo punto de anclaje centrado a ≥ 65 cm de la pared) o silla huevo con soporte sin taladrar.`;
  } else if (params.mountType === "soporte") {
    recommendedMount =
      spaceCm >= 350
        ? "Soporte universal de acero o madera curvada de 3,2 a 4,0 m"
        : "Soporte metálico compacto de 9 pies (2,80–3,00 m) sin taladrar";
    anchorHeightCm = 115;
    maxHammockLengthCm = Math.min(spaceCm, 380);
    safetyNote = `No necesitas taladrar paredes ni tener árboles. Deja al menos 25 cm extra por lado respecto a los ${params.spaceLengthM.toFixed(1)} m disponibles para paso cómodo.`;
  } else if (spaceCm > 380) {
    extensionCordEachSideCm = Math.round((spaceCm - 330) / 2);
    safetyNote = `Separación amplia (${params.spaceLengthM.toFixed(1)} m): añade ~${extensionCordEachSideCm} cm de correa tree strap o cuerda de poliéster por cada extremo y eleva el punto de amarre a ~${anchorHeightCm} cm para no tocar el suelo.`;
  }

  const scored = HAMMOCK_SELECTOR_MODELS.map((m) => {
    let score = 0;
    if (m.environments.includes(params.environment)) score += 38;
    if (m.mountType === params.mountType) score += 26;
    if (spaceCm < 245 && m.mountType !== "dos-puntos" && m.minSpaceCm <= spaceCm + 15) score += 28;
    if (m.minSpaceCm <= spaceCm + 10) score += 20;
    else score -= 35;
    if (m.capacityKg >= params.targetCapacityKg && m.capacityKg >= params.userWeightKg + 20) score += 22;
    else if (m.capacityKg >= params.userWeightKg) score += 8;
    else score -= 40;
    if (m.fabricPref.includes(params.fabricPref)) score += 18;
    if (
      (params.environment === "terraza-soporte" || params.environment === "camping-ligero" || params.environment === "vivac-mosquitos") &&
      m.weatherproof
    ) {
      score += 8;
    }
    return { model: m, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.model);

  return {
    recommendedMount,
    anchorHeightCm,
    maxHammockLengthCm,
    extensionCordEachSideCm,
    lateralForceKgf,
    safetyNote,
    matchedModels: scored,
  };
}
