export type Kategorie = "stahl" | "rohre" | "sonderanfertigung";

export interface Produkt {
  id: string;
  slug: string;
  name: string;
  kategorie: Kategorie;
  preis: number;
  einheit: string;
  beschreibung: string;
  kurzinfo: string;
  bild_url: string;
  lagerbestand: number;
  auf_anfrage: boolean;
  technische_daten?: Record<string, string>;
}

export const produkte: Produkt[] = [
  {
    id: "1",
    slug: "ipe-200-stahltraeger",
    name: "IPE 200 Stahlträger",
    kategorie: "stahl",
    preis: 89.5,
    einheit: "lfm",
    beschreibung:
      "Warmgewalzter I-Träger IPE 200 nach DIN EN 10034. Ideal für Deckenkonstruktionen, Hallenbauten und tragende Stahlstrukturen. Lieferung in Standardlängen von 6 m oder nach Maß.",
    kurzinfo: "Warmgewalzter I-Träger nach DIN EN 10034",
    bild_url: "/images/ipe200.webp",
    lagerbestand: 150,
    auf_anfrage: false,
    technische_daten: {
      Höhe: "200 mm",
      Breite: "100 mm",
      Gewicht: "22,4 kg/m",
      Material: "S235JR",
      Norm: "DIN EN 10034",
    },
  },
  {
    id: "2",
    slug: "hea-240-stahltraeger",
    name: "HEA 240 Stahlträger",
    kategorie: "stahl",
    preis: 134.0,
    einheit: "lfm",
    beschreibung:
      "Breitflanschträger HEA 240 für schwere Tragkonstruktionen. Besonders geeignet für Stützen und Träger mit hohen Querkraftbeanspruchungen.",
    kurzinfo: "Breitflanschträger für schwere Tragkonstruktionen",
    bild_url: "/images/hea240.webp",
    lagerbestand: 80,
    auf_anfrage: false,
    technische_daten: {
      Höhe: "230 mm",
      Breite: "240 mm",
      Gewicht: "60,3 kg/m",
      Material: "S235JR / S355JR",
      Norm: "DIN EN 10034",
    },
  },
  {
    id: "3",
    slug: "stahlblech-5mm",
    name: "Stahlblech 5 mm",
    kategorie: "stahl",
    preis: 6.8,
    einheit: "kg",
    beschreibung:
      "Warmgewalztes Stahlblech 5 mm Stärke. Universell einsetzbar im Maschinenbau, Stahlbau und in der Fertigung. Zuschnitt auf Maß möglich.",
    kurzinfo: "Warmgewalztes Blech, Zuschnitt auf Maß",
    bild_url: "/images/blech5mm.webp",
    lagerbestand: 500,
    auf_anfrage: false,
    technische_daten: {
      Stärke: "5 mm",
      Breite: "bis 2.000 mm",
      Länge: "bis 6.000 mm",
      Material: "S235JR",
      Oberfläche: "warmgewalzt, schwarz",
    },
  },
  {
    id: "4",
    slug: "edelstahlblech-2mm-304",
    name: "Edelstahlblech 2 mm (1.4301)",
    kategorie: "stahl",
    preis: 18.5,
    einheit: "kg",
    beschreibung:
      "Kaltgewalztes Edelstahlblech 2B-Oberfläche, Werkstoff 1.4301 (304). Für Lebensmittelindustrie, Chemie und dekorative Anwendungen.",
    kurzinfo: "Edelstahl 1.4301, 2B-Oberfläche, kaltgewalzt",
    bild_url: "/images/edelstahl2mm.webp",
    lagerbestand: 200,
    auf_anfrage: false,
    technische_daten: {
      Stärke: "2 mm",
      Werkstoff: "1.4301 (304)",
      Oberfläche: "2B kaltgewalzt",
      Breite: "bis 1.500 mm",
    },
  },
  {
    id: "5",
    slug: "stahlrohr-rund-60x5",
    name: "Stahlrohr rund 60,3 × 5 mm",
    kategorie: "rohre",
    preis: 28.9,
    einheit: "lfm",
    beschreibung:
      "Nahtloses Stahlrohr nach DIN EN 10220. Geeignet für Druckleitungen, Maschinenbau und Konstruktionsanwendungen. Lieferung in 6-m-Stangen oder Zuschnitt.",
    kurzinfo: "Nahtloses Stahlrohr nach DIN EN 10220",
    bild_url: "/images/rohr60x5.jpg",
    lagerbestand: 120,
    auf_anfrage: false,
    technische_daten: {
      Außendurchmesser: "60,3 mm",
      Wandstärke: "5 mm",
      Material: "S235JRH",
      Norm: "DIN EN 10220",
    },
  },
  {
    id: "6",
    slug: "edelstahlrohr-rund-50x2",
    name: "Edelstahlrohr rund 50 × 2 mm",
    kategorie: "rohre",
    preis: 42.0,
    einheit: "lfm",
    beschreibung:
      "Geschweißtes Edelstahlrohr Werkstoff 1.4301. Gebeizt und passiviert. Für Geländer, Lebensmittelleitungen und dekorative Anwendungen.",
    kurzinfo: "Edelstahlrohr 1.4301, gebeizt & passiviert",
    bild_url: "/images/edelstahlrohr50x2.webp",
    lagerbestand: 90,
    auf_anfrage: false,
    technische_daten: {
      Außendurchmesser: "50 mm",
      Wandstärke: "2 mm",
      Werkstoff: "1.4301 (304)",
      Oberfläche: "gebeizt/passiviert",
    },
  },
  {
    id: "7",
    slug: "vierkantrohr-stahl-100x5",
    name: "Vierkantrohr 100 × 100 × 5 mm",
    kategorie: "rohre",
    preis: 38.5,
    einheit: "lfm",
    beschreibung:
      "Geschweißtes Hohlprofil quadratisch nach DIN EN 10219. Für Stahlkonstruktionen, Geländer und Rahmenbauten.",
    kurzinfo: "Quadratisches Hohlprofil nach DIN EN 10219",
    bild_url: "/images/vierkant100x5.jpg",
    lagerbestand: 60,
    auf_anfrage: false,
    technische_daten: {
      Abmessung: "100 × 100 mm",
      Wandstärke: "5 mm",
      Material: "S235JRH",
      Norm: "DIN EN 10219",
    },
  },
  {
    id: "8",
    slug: "rechteckrohr-120x60x3",
    name: "Rechteckrohr 120 × 60 × 3 mm",
    kategorie: "rohre",
    preis: 26.0,
    einheit: "lfm",
    beschreibung:
      "Rechteckiges Hohlprofil, warmgefertigt. Vielseitig einsetzbar im Metallbau, für Rahmen und Gestelle.",
    kurzinfo: "Rechteckhohlprofil, warmgefertigt",
    bild_url: "/images/rechteck120x60.webp",
    lagerbestand: 75,
    auf_anfrage: false,
    technische_daten: {
      Abmessung: "120 × 60 mm",
      Wandstärke: "3 mm",
      Material: "S235JRH",
    },
  },
  {
    id: "9",
    slug: "laserschnitt-sonderanfertigung",
    name: "Laserschnitt nach Zeichnung",
    kategorie: "sonderanfertigung",
    preis: 0,
    einheit: "Stück",
    beschreibung:
      "Präzisionslaserschnitt nach Ihrer CAD-Zeichnung oder DXF-Datei. Materialien: Stahl, Edelstahl, Aluminium bis 25 mm Stärke. Toleranz ±0,1 mm. Auf Anfrage mit Kantenbearbeitung und Oberflächenbehandlung.",
    kurzinfo: "CNC-Laserschnitt nach Ihrer Zeichnung",
    bild_url: "/images/laser.webp",
    lagerbestand: 0,
    auf_anfrage: true,
    technische_daten: {
      Genauigkeit: "±0,1 mm",
      "Max. Blechgröße": "3.000 × 1.500 mm",
      Materialien: "Stahl, Edelstahl, Alu",
      "Max. Stärke": "25 mm (Stahl)",
    },
  },
  {
    id: "10",
    slug: "schweisskkonstruktion-massgefertigt",
    name: "Schweißkonstruktion nach Maß",
    kategorie: "sonderanfertigung",
    preis: 0,
    einheit: "Stück",
    beschreibung:
      "Individuelle Schweißkonstruktionen nach Ihren Vorgaben. Von der einfachen Halterung bis zur komplexen Stahlstruktur. WIG, MAG und Elektroschweißen. Lieferung mit Schweißnahtprüfung und Dokumentation auf Wunsch.",
    kurzinfo: "Individuelle Schweißkonstruktionen nach Ihren Plänen",
    bild_url: "/images/schweiss.webp",
    lagerbestand: 0,
    auf_anfrage: true,
    technische_daten: {
      Verfahren: "WIG, MAG, Elektrode",
      Prüfung: "auf Anfrage",
      Dokumentation: "Schweißnahtprotokoll",
    },
  },
];

export const kategorieLabels: Record<Kategorie, string> = {
  stahl: "Stahl & Träger",
  rohre: "Rohre & Profile",
  sonderanfertigung: "Sonderanfertigungen",
};

export function getProduktBySlug(slug: string): Produkt | undefined {
  return produkte.find((p) => p.slug === slug);
}

export function getProduktByKategorie(kat: Kategorie): Produkt[] {
  return produkte.filter((p) => p.kategorie === kat);
}
