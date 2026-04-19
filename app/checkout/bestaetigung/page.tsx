import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function BestaetigunsPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <CheckCircle size={72} className="mx-auto text-green-500 mb-6" />
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Bestellung eingegangen!
      </h1>
      <p className="text-gray-600 leading-relaxed mb-8">
        Vielen Dank für Ihre Bestellung. Wir haben Ihre Anfrage erhalten und werden uns
        baldmöglichst mit einer Auftragsbestätigung bei Ihnen melden.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/">
          <Button variant="outline">Zur Startseite</Button>
        </Link>
        <Link href="/produkte">
          <Button>Weitere Produkte</Button>
        </Link>
      </div>
    </div>
  );
}
