"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowLeft, Plus, Pencil, Trash2, Save } from "lucide-react";
import { produkte as initialProdukte, kategorieLabels, type Produkt, type Kategorie } from "@/lib/produkte";

const emptyForm = {
  name: "",
  slug: "",
  kategorie: "stahl" as Kategorie,
  preis: 0,
  einheit: "lfm",
  beschreibung: "",
  kurzinfo: "",
  lagerbestand: 0,
  auf_anfrage: false,
};

export default function AdminProduktePage() {
  const [liste, setListe] = useState<Produkt[]>(initialProdukte);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : type === "number"
        ? parseFloat(value)
        : value,
    }));
  };

  const openNeu = () => {
    setForm(emptyForm);
    setEditId(null);
    setDialogOpen(true);
  };

  const openEdit = (p: Produkt) => {
    setForm({
      name: p.name,
      slug: p.slug,
      kategorie: p.kategorie,
      preis: p.preis,
      einheit: p.einheit,
      beschreibung: p.beschreibung,
      kurzinfo: p.kurzinfo,
      lagerbestand: p.lagerbestand,
      auf_anfrage: p.auf_anfrage,
    });
    setEditId(p.id);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editId) {
      setListe((l) =>
        l.map((p) =>
          p.id === editId
            ? { ...p, ...form }
            : p
        )
      );
    } else {
      const newProd: Produkt = {
        ...form,
        id: Date.now().toString(),
        bild_url: "",
        slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-"),
      };
      setListe((l) => [...l, newProd]);
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Produkt wirklich löschen?")) {
      setListe((l) => l.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin">
          <Button variant="ghost" size="icon">
            <ArrowLeft size={18} />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Produkte verwalten</h1>
          <p className="text-sm text-gray-500">{liste.length} Produkte</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={openNeu}>
              <Plus size={16} className="mr-2" /> Neues Produkt
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editId ? "Produkt bearbeiten" : "Neues Produkt"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Name *</Label>
                <Input name="name" value={form.name} onChange={handleChange} className="mt-1" />
              </div>
              <div>
                <Label>Slug (URL-Name)</Label>
                <Input name="slug" value={form.slug} onChange={handleChange} className="mt-1" placeholder="ipe-200-traeger" />
              </div>
              <div>
                <Label>Kategorie</Label>
                <select
                  name="kategorie"
                  value={form.kategorie}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="stahl">Stahl & Träger</option>
                  <option value="rohre">Rohre & Profile</option>
                  <option value="sonderanfertigung">Sonderanfertigungen</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Preis (€)</Label>
                  <Input name="preis" type="number" step="0.01" value={form.preis} onChange={handleChange} className="mt-1" />
                </div>
                <div>
                  <Label>Einheit</Label>
                  <Input name="einheit" value={form.einheit} onChange={handleChange} className="mt-1" placeholder="lfm / kg / Stück" />
                </div>
              </div>
              <div>
                <Label>Kurzinfo</Label>
                <Input name="kurzinfo" value={form.kurzinfo} onChange={handleChange} className="mt-1" />
              </div>
              <div>
                <Label>Beschreibung</Label>
                <Textarea name="beschreibung" value={form.beschreibung} onChange={handleChange} rows={3} className="mt-1" />
              </div>
              <div>
                <Label>Lagerbestand</Label>
                <Input name="lagerbestand" type="number" value={form.lagerbestand} onChange={handleChange} className="mt-1" />
              </div>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  name="auf_anfrage"
                  checked={form.auf_anfrage}
                  onChange={handleChange}
                />
                Nur auf Anfrage (kein Direktkauf)
              </label>
              <Button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-700">
                <Save size={16} className="mr-2" />
                {editId ? "Änderungen speichern" : "Produkt erstellen"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Produkttabelle */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Produkt</th>
                <th className="text-left p-4 font-semibold text-gray-700">Kategorie</th>
                <th className="text-right p-4 font-semibold text-gray-700">Preis</th>
                <th className="text-right p-4 font-semibold text-gray-700">Lager</th>
                <th className="text-center p-4 font-semibold text-gray-700">Status</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody>
              {liste.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.slug}</div>
                  </td>
                  <td className="p-4 text-gray-600">{kategorieLabels[p.kategorie]}</td>
                  <td className="p-4 text-right text-gray-900">
                    {p.auf_anfrage ? "—" : `${p.preis.toFixed(2)} €/${p.einheit}`}
                  </td>
                  <td className="p-4 text-right text-gray-600">{p.lagerbestand}</td>
                  <td className="p-4 text-center">
                    {p.auf_anfrage ? (
                      <Badge variant="secondary">Auf Anfrage</Badge>
                    ) : p.lagerbestand > 0 ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Auf Lager</Badge>
                    ) : (
                      <Badge variant="destructive">Ausverkauft</Badge>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-400 hover:text-red-600" onClick={() => handleDelete(p.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="text-xs text-gray-400 mt-4 text-center">
        Hinweis: Änderungen werden aktuell nur lokal gespeichert. Für dauerhafte Speicherung Supabase konfigurieren.
      </p>
    </div>
  );
}
