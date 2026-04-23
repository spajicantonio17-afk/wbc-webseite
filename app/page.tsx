import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  Truck,
  Shield,
  Headphones,
  ArrowRight,
  Star,
} from "lucide-react";
import Image from "next/image";
import { kategorieLabels, produkte } from "@/lib/produkte";

const kategorien = [
  {
    slug: "stahl",
    icon: "🔩",
    beschreibung:
      "IPE/HEA-Träger, Flachstahl, Bleche und Profile für Bau und Industrie",
    bild: "bg-gradient-to-br from-slate-700 to-slate-900",
  },
  {
    slug: "rohre",
    icon: "🔧",
    beschreibung:
      "Rund-, Vierkant- und Rechteckrohre aus Stahl, Edelstahl und Aluminium",
    bild: "bg-gradient-to-br from-blue-700 to-blue-900",
  },
  {
    slug: "sonderanfertigung",
    icon: "⚙️",
    beschreibung:
      "Laserschnitt, Schweißkonstruktionen und Zuschnitte nach Ihrer Zeichnung",
    bild: "bg-gradient-to-br from-orange-600 to-orange-800",
  },
];

const usps = [
  {
    icon: CheckCircle,
    title: "Zertifizierte Qualität",
    text: "Alle Produkte mit Materialzertifikaten nach DIN EN 10204",
  },
  {
    icon: Truck,
    title: "Schnelle Lieferung",
    text: "Lagerware innerhalb von 2–3 Werktagen in ganz Deutschland",
  },
  {
    icon: Shield,
    title: "Geprüfte Materialien",
    text: "Stahl aus europäischer Produktion, CE-konform",
  },
  {
    icon: Headphones,
    title: "Persönliche Beratung",
    text: "Unser Fachteam hilft Ihnen bei der richtigen Materialauswahl",
  },
];

const referenzen = [
  {
    name: "Müller Bau GmbH",
    branche: "Hochbau",
    text: "Zuverlässige Lieferungen, top Qualität. Seit 5 Jahren unser Hauptlieferant.",
    sterne: 5,
  },
  {
    name: "TechMetall AG",
    branche: "Maschinenbau",
    text: "Perfekte Sonderanfertigungen — pünktlich und präzise auf den Millimeter.",
    sterne: 5,
  },
  {
    name: "Hafenbau Nord",
    branche: "Schwermaschinenbau",
    text: "Großaufträge werden reibungslos abgewickelt. Kompetenter Ansprechpartner.",
    sterne: 5,
  },
];

export default function Startseite() {
  const neuesteProdukte = produkte.filter((p) => !p.auf_anfrage).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#1F2937] to-[#111827] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <Badge className="mb-6 bg-blue-600 hover:bg-blue-600 text-white border-0">
            Ihr Metallspezialist in Hamburg
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 max-w-3xl">
            Präzision aus Stahl —<br />
            <span className="text-blue-400">seit Jahrzehnten</span> Ihr Partner
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
            Stahlträger, Rohre, Profile und Sonderanfertigungen direkt vom
            Hersteller. Für Handwerk, Industrie und Großprojekte.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/produkte">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Produkte ansehen <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link href="/anfrage">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900"
              >
                Angebot anfragen
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Kategorien */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Unsere Produktkategorien
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Von Lagerware bis zur Einzelanfertigung — wir liefern alles aus
            einer Hand.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {kategorien.map((kat) => (
            <Link
              key={kat.slug}
              href={`/produkte?kategorie=${kat.slug}`}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                <div
                  className={`${kat.bild} h-36 flex items-center justify-center text-5xl`}
                >
                  {kat.icon}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {kategorieLabels[kat.slug as keyof typeof kategorieLabels]}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {kat.beschreibung}
                  </p>
                  <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium mt-4">
                    Alle anzeigen <ArrowRight size={14} />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* USPs */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Warum StahlWerk Bremer?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {usps.map((usp) => (
              <Card key={usp.title} className="text-center p-6">
                <usp.icon className="mx-auto mb-4 text-blue-600" size={36} />
                <h3 className="font-bold text-gray-900 mb-2">{usp.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {usp.text}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Produktvorschau */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Beliebte Produkte
          </h2>
          <Link href="/produkte">
            <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
              Alle ansehen <ArrowRight size={16} className="ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {neuesteProdukte.map((p) => (
            <Link key={p.id} href={`/produkte/${p.slug}`} className="group">
              <Card className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-48 relative bg-gray-100">
                  <Image
                    src={p.bild_url}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {kategorieLabels[p.kategorie]}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {p.kurzinfo}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-blue-600 font-bold text-lg">
                      {p.preis.toFixed(2)} € /{p.einheit}
                    </span>
                    <span className="text-xs text-green-600 font-medium">
                      Auf Lager
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Referenzen */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Was unsere Kunden sagen
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {referenzen.map((ref) => (
              <Card key={ref.name} className="p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: ref.sterne }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4 leading-relaxed">
                  &ldquo;{ref.text}&rdquo;
                </p>
                <div>
                  <span className="font-semibold text-gray-900">
                    {ref.name}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">
                    {ref.branche}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Individuelle Anforderungen?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Sonderanfertigungen, Großmengen oder ein maßgeschneidertes Angebot —
            sprechen Sie uns an.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/anfrage">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Jetzt Angebot anfragen
              </Button>
            </Link>
            <Link href="/kontakt">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Kontakt aufnehmen
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
