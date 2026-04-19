"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from "lucide-react";

export default function KontaktPage() {
  const [form, setForm] = useState({ name: "", email: "", betreff: "", nachricht: "" });
  const [abgesendet, setAbgesendet] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/anfrage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, produkt_info: form.betreff, notizen: form.nachricht }),
    });
    setLoading(false);
    setAbgesendet(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Kontakt</h1>
        <p className="text-gray-600 text-lg">
          Wir sind für Sie da — persönlich, telefonisch oder per E-Mail.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kontaktformular */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              {abgesendet ? (
                <div className="text-center py-12">
                  <CheckCircle size={56} className="mx-auto text-green-500 mb-4" />
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Nachricht erhalten!</h2>
                  <p className="text-gray-600">Wir melden uns innerhalb von 24 Stunden.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-bold text-gray-900 text-lg mb-2">Nachricht senden</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input id="name" name="name" value={form.name} onChange={handleChange} required className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="email">E-Mail *</Label>
                      <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="betreff">Betreff</Label>
                    <Input id="betreff" name="betreff" value={form.betreff} onChange={handleChange} className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="nachricht">Nachricht *</Label>
                    <Textarea id="nachricht" name="nachricht" value={form.nachricht} onChange={handleChange} rows={5} required className="mt-1" />
                  </div>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={loading}>
                    <Send size={16} className="mr-2" />
                    {loading ? "Senden..." : "Nachricht senden"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Kontaktinfos */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600 text-sm">
                    Hafenstraße 42<br />
                    20359 Hamburg<br />
                    Deutschland
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Phone size={20} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Telefon</h3>
                  <a href="tel:+4940123456789" className="text-blue-600 text-sm hover:underline">
                    +49 40 123 456 789
                  </a>
                  <p className="text-xs text-gray-500 mt-0.5">Mo–Fr, 8–17 Uhr</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Mail size={20} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">E-Mail</h3>
                  <a href="mailto:info@stahlwerk-bremer.de" className="text-blue-600 text-sm hover:underline">
                    info@stahlwerk-bremer.de
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Öffnungszeiten</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex justify-between gap-4">
                      <span>Mo – Fr</span>
                      <span>08:00 – 17:00</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Samstag</span>
                      <span>09:00 – 13:00</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Sonntag</span>
                      <span>Geschlossen</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Google Maps Embed-Platzhalter */}
          <div className="bg-gray-100 rounded-xl h-48 flex items-center justify-center text-gray-400 text-sm">
            <div className="text-center">
              <MapPin size={32} className="mx-auto mb-2 text-gray-300" />
              Google Maps<br />
              <span className="text-xs">(API-Key erforderlich)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
