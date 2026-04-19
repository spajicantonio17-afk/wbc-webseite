import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">SW</span>
            </div>
            <div>
              <span className="font-bold text-white text-base leading-none">StahlWerk</span>
              <span className="block text-blue-400 text-xs font-medium leading-none">Bremer GmbH</span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Präzision aus Stahl. Seit Jahrzehnten Ihr zuverlässiger Partner für Stahlprodukte und Metallverarbeitung.
          </p>
        </div>

        {/* Produkte */}
        <div>
          <h3 className="text-white font-semibold mb-4">Produkte</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/produkte?kategorie=stahl" className="hover:text-white transition-colors">Stahl & Träger</Link></li>
            <li><Link href="/produkte?kategorie=rohre" className="hover:text-white transition-colors">Rohre & Profile</Link></li>
            <li><Link href="/produkte?kategorie=sonderanfertigung" className="hover:text-white transition-colors">Sonderanfertigungen</Link></li>
            <li><Link href="/anfrage" className="hover:text-white transition-colors">Angebot anfragen</Link></li>
          </ul>
        </div>

        {/* Unternehmen */}
        <div>
          <h3 className="text-white font-semibold mb-4">Unternehmen</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/ueber-uns" className="hover:text-white transition-colors">Über uns</Link></li>
            <li><Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link></li>
            <li><Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link></li>
            <li><Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link></li>
          </ul>
        </div>

        {/* Kontakt */}
        <div>
          <h3 className="text-white font-semibold mb-4">Kontakt</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 text-blue-400 shrink-0" />
              <span>Hafenstraße 42<br />20359 Hamburg</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-blue-400 shrink-0" />
              <a href="tel:+4940123456789" className="hover:text-white transition-colors">+49 40 123 456 789</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-blue-400 shrink-0" />
              <a href="mailto:info@stahlwerk-bremer.de" className="hover:text-white transition-colors">info@stahlwerk-bremer.de</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} StahlWerk Bremer GmbH. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
