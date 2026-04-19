import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Factory, Handshake } from "lucide-react";

const meilensteine = [
  { jahr: "1978", text: "Gründung als Einzelunternehmen durch Heinrich Bremer in Hamburg" },
  { jahr: "1985", text: "Erweiterung um eigene Fertigungsanlage und CNC-Bearbeitung" },
  { jahr: "1998", text: "Umwandlung zur GmbH, Erweiterung auf 50 Mitarbeiter" },
  { jahr: "2005", text: "Einführung moderner Laserschneide-Technologie" },
  { jahr: "2015", text: "Zertifizierung nach DIN EN ISO 9001:2015" },
  { jahr: "2022", text: "Launch des Online-Shops für Lagerprodukte" },
];

const team = [
  { name: "Klaus Bremer", rolle: "Geschäftsführer", initials: "KB" },
  { name: "Sandra Hoffmann", rolle: "Vertriebsleiterin", initials: "SH" },
  { name: "Michael Weber", rolle: "Produktionsleiter", initials: "MW" },
  { name: "Jana Schulze", rolle: "Kundenberatung", initials: "JS" },
];

const werte = [
  { icon: Award, titel: "Qualität", text: "Jedes Produkt wird nach strengen Qualitätsnormen gefertigt und geprüft." },
  { icon: Users, titel: "Partnerschaft", text: "Langfristige Beziehungen zu unseren Kunden sind uns wichtiger als Einzelgeschäfte." },
  { icon: Factory, titel: "Expertise", text: "Über 45 Jahre Erfahrung in der Metallverarbeitung und dem Stahlhandel." },
  { icon: Handshake, titel: "Verlässlichkeit", text: "Zugesagte Liefertermine werden eingehalten — das ist unser Versprechen." },
];

export default function UeberUnsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-[#1F2937] to-[#111827] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Badge className="mb-4 bg-blue-600 text-white border-0">Seit 1978</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Über StahlWerk Bremer GmbH
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Wir sind ein inhabergeführtes Unternehmen aus Hamburg mit über 45 Jahren
            Erfahrung in der Metallverarbeitung und dem Stahlhandel.
          </p>
        </div>
      </section>

      {/* Geschichte */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Unsere Geschichte</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Was 1978 als kleiner Handwerksbetrieb von Heinrich Bremer begann, ist heute
              eines der führenden Unternehmen für Stahlprodukte und Metallverarbeitung im
              norddeutschen Raum.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Mit modernsten Maschinen, einem erfahrenen Team von über 60 Fachkräften und
              einem gut sortierten Lager beliefern wir Kunden aus dem Handwerk, der Industrie
              und dem Bauwesen.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Unser Anspruch ist einfach: Qualität, Zuverlässigkeit und persönliche Beratung —
              so wie es Heinrich Bremer von Anfang an gelebt hat.
            </p>
          </div>

          {/* Meilensteine */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Meilensteine</h3>
            <div className="space-y-4">
              {meilensteine.map((m) => (
                <div key={m.jahr} className="flex gap-4">
                  <div className="shrink-0 w-16 h-16 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                    {m.jahr}
                  </div>
                  <div className="flex items-center">
                    <p className="text-gray-700 text-sm leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Werte */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
            Unsere Werte
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {werte.map((w) => (
              <Card key={w.titel} className="text-center p-6">
                <w.icon className="mx-auto mb-4 text-blue-600" size={36} />
                <h3 className="font-bold text-gray-900 mb-2">{w.titel}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{w.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
          Unser Team
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((person) => (
            <Card key={person.name} className="text-center p-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                {person.initials}
              </div>
              <h3 className="font-semibold text-gray-900">{person.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{person.rolle}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Zahlen */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">45+</div>
              <div className="text-blue-200 text-sm">Jahre Erfahrung</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">60+</div>
              <div className="text-blue-200 text-sm">Mitarbeiter</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-200 text-sm">Stammkunden</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10.000+</div>
              <div className="text-blue-200 text-sm">Aufträge / Jahr</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
