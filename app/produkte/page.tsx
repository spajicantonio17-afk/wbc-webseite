"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingCart, MessageSquare } from "lucide-react";
import { produkte, kategorieLabels, type Kategorie } from "@/lib/produkte";
import { useWarenkorb } from "@/lib/warenkorb-store";
import { Suspense } from "react";

const kategorieOptionen: { value: string; label: string }[] = [
  { value: "alle", label: "Alle Kategorien" },
  { value: "stahl", label: kategorieLabels["stahl"] },
  { value: "rohre", label: kategorieLabels["rohre"] },
  { value: "sonderanfertigung", label: kategorieLabels["sonderanfertigung"] },
];

function ProduktlisteInner() {
  const searchParams = useSearchParams();
  const initialKategorie = searchParams.get("kategorie") || "alle";
  const [suche, setSuche] = useState("");
  const [aktiveKategorie, setAktiveKategorie] = useState(initialKategorie);
  const addItem = useWarenkorb((s) => s.addItem);

  const gefilterte = useMemo(() => {
    return produkte.filter((p) => {
      const matchKat =
        aktiveKategorie === "alle" || p.kategorie === aktiveKategorie;
      const matchSuche =
        suche === "" ||
        p.name.toLowerCase().includes(suche.toLowerCase()) ||
        p.beschreibung.toLowerCase().includes(suche.toLowerCase());
      return matchKat && matchSuche;
    });
  }, [aktiveKategorie, suche]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Produktkatalog</h1>
        <p className="text-gray-600">
          {gefilterte.length} Produkte gefunden
        </p>
      </div>

      {/* Filter + Suche */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="relative flex-1 min-w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <Input
            placeholder="Produkte suchen..."
            value={suche}
            onChange={(e) => setSuche(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {kategorieOptionen.map((opt) => (
            <Button
              key={opt.value}
              variant={aktiveKategorie === opt.value ? "default" : "outline"}
              size="sm"
              onClick={() => setAktiveKategorie(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Produktgrid */}
      {gefilterte.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">Keine Produkte gefunden.</p>
          <Button
            variant="link"
            className="mt-2"
            onClick={() => {
              setSuche("");
              setAktiveKategorie("alle");
            }}
          >
            Filter zurücksetzen
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {gefilterte.map((p) => (
            <Card
              key={p.id}
              className="overflow-hidden hover:shadow-md transition-shadow group"
            >
              <Link href={`/produkte/${p.slug}`}>
                <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-4xl">
                    {p.kategorie === "stahl"
                      ? "🔩"
                      : p.kategorie === "rohre"
                      ? "🔧"
                      : "⚙️"}
                  </span>
                </div>
              </Link>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2 text-xs">
                  {kategorieLabels[p.kategorie]}
                </Badge>
                <Link href={`/produkte/${p.slug}`}>
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm leading-snug mb-1">
                    {p.name}
                  </h3>
                </Link>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                  {p.kurzinfo}
                </p>

                {p.auf_anfrage ? (
                  <div>
                    <span className="text-sm text-orange-600 font-medium block mb-2">
                      Preis auf Anfrage
                    </span>
                    <Link href={`/anfrage?produkt=${p.slug}`}>
                      <Button size="sm" variant="outline" className="w-full text-xs">
                        <MessageSquare size={14} className="mr-1" />
                        Anfrage senden
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-600 font-bold">
                        {p.preis.toFixed(2)} €
                      </span>
                      <span className="text-xs text-gray-500">/{p.einheit}</span>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/produkte/${p.slug}`} className="flex-1">
                        <Button size="sm" variant="outline" className="w-full text-xs">
                          Details
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        className="flex-1 text-xs bg-blue-600 hover:bg-blue-700"
                        onClick={() => addItem(p, 1)}
                      >
                        <ShoppingCart size={12} className="mr-1" />
                        Kaufen
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProduktlistePage() {
  return (
    <Suspense>
      <ProduktlisteInner />
    </Suspense>
  );
}
