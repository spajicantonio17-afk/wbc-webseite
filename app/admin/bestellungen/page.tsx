import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Database } from "lucide-react";

export default function BestellungenPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin">
          <Button variant="ghost" size="icon">
            <ArrowLeft size={18} />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bestellungen & Anfragen</h1>
        </div>
      </div>

      <Card>
        <CardContent className="py-20 text-center">
          <Database size={48} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Supabase nicht konfiguriert</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Um Bestellungen und Anfragen anzuzeigen, bitte Supabase konfigurieren.
            Fügen Sie die Umgebungsvariablen in <code className="bg-gray-100 px-1 rounded">.env.local</code> ein.
          </p>
          <Badge variant="secondary" className="mt-4">
            Schritt 10 im Setup-Guide
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
