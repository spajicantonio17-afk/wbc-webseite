"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Send } from "lucide-react";
import { getProduktBySlug } from "@/lib/produkte";

function AnfrageFormInner() {
  const searchParams = useSearchParams();
  const produktSlug = searchParams.get("produkt");
  const vorausProd = produktSlug ? getProduktBySlug(produktSlug) : null;

  const [form, setForm] = useState({
    name: "",
    firma: "",
    email: "",
    telefon: "",
    produkt_info: vorausProd ? vorausProd.name : "",
    menge: "",
    notizen: "",
  });
  const [abgesendet, setAbgesendet] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/anfrage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setAbgesendet(true);
  };

  if (abgesendet) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-6" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Anfrage gesendet!
        </h1>
        <p className="text-gray-600">
          Wir haben Ihre Anfrage erhalten und melden uns innerhalb von 24
          Stunden bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Angebot anfragen
        </h1>
        <p className="text-gray-600">
          Sonderanfertigungen, Großmengen oder spezielle Anforderungen? Wir
          machen Ihnen ein maßgeschneidertes Angebot.
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="firma">Firma</Label>
                <Input
                  id="firma"
                  name="firma"
                  value={form.firma}
                  onChange={handleChange}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="email">E-Mail *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="telefon">Telefon</Label>
                <Input
                  id="telefon"
                  name="telefon"
                  value={form.telefon}
                  onChange={handleChange}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="produkt_info">Gewünschtes Produkt / Material *</Label>
              <Input
                id="produkt_info"
                name="produkt_info"
                value={form.produkt_info}
                onChange={handleChange}
                required
                placeholder="z.B. IPE 200 Stahlträger, Laserschnitt nach Zeichnung..."
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="menge">Menge / Stückzahl</Label>
              <Input
                id="menge"
                name="menge"
                value={form.menge}
                onChange={handleChange}
                placeholder="z.B. 50 lfm, 200 kg, 10 Stück..."
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="notizen">Weitere Informationen</Label>
              <Textarea
                id="notizen"
                name="notizen"
                value={form.notizen}
                onChange={handleChange}
                rows={4}
                placeholder="Toleranzen, Liefertermin, Besonderheiten..."
                className="mt-1"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={loading}
            >
              <Send size={16} className="mr-2" />
              {loading ? "Wird gesendet..." : "Anfrage absenden"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AnfragePage() {
  return (
    <Suspense>
      <AnfrageFormInner />
    </Suspense>
  );
}
