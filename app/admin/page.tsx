"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Package, ShoppingBag, MessageSquare } from "lucide-react";
import { produkte } from "@/lib/produkte";

const ADMIN_PASSWORT = "stahlwerk2024";

export default function AdminPage() {
  const [eingeloggt, setEingeloggt] = useState(false);
  const [passwort, setPasswort] = useState("");
  const [fehler, setFehler] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwort === ADMIN_PASSWORT) {
      setEingeloggt(true);
    } else {
      setFehler(true);
    }
  };

  if (!eingeloggt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="w-full max-w-sm">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock size={20} className="text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Admin-Bereich</h1>
              <p className="text-sm text-gray-500 mt-1">StahlWerk Bremer GmbH</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="passwort">Passwort</Label>
                <Input
                  id="passwort"
                  type="password"
                  value={passwort}
                  onChange={(e) => { setPasswort(e.target.value); setFehler(false); }}
                  className="mt-1"
                  required
                />
                {fehler && (
                  <p className="text-red-500 text-xs mt-1">Falsches Passwort</p>
                )}
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Einloggen
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin-Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">StahlWerk Bremer GmbH</p>
        </div>
        <Button variant="outline" onClick={() => setEingeloggt(false)}>
          Abmelden
        </Button>
      </div>

      {/* Statistiken */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <Package size={32} className="text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{produkte.length}</div>
              <div className="text-sm text-gray-500">Produkte</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <ShoppingBag size={32} className="text-green-600" />
            <div>
              <div className="text-2xl font-bold text-gray-900">—</div>
              <div className="text-sm text-gray-500">Bestellungen</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <MessageSquare size={32} className="text-orange-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900">—</div>
              <div className="text-sm text-gray-500">Anfragen</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigations-Kacheln */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/admin/produkte">
          <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <Package size={32} className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
              <h2 className="text-lg font-bold text-gray-900 mb-1">Produkte verwalten</h2>
              <p className="text-sm text-gray-500">
                Produkte hinzufügen, bearbeiten und löschen
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/bestellungen">
          <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <ShoppingBag size={32} className="text-green-600 mb-3 group-hover:scale-110 transition-transform" />
              <h2 className="text-lg font-bold text-gray-900 mb-1">Bestellungen ansehen</h2>
              <p className="text-sm text-gray-500">
                Übersicht aller Bestellungen und Anfragen
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
