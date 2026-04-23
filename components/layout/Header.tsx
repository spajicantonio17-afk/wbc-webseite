"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { useWarenkorb } from "@/lib/warenkorb-store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

const navLinks = [
  { href: "/produkte", label: "Produkte" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const anzahlItems = useWarenkorb((s) => s.anzahlItems)();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50 shadow-sm">
      {/* Topbar */}
      <div className="bg-[#1F2937] text-white text-xs py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-end gap-6">
          <a href="tel:+4940123456789" className="flex items-center gap-1 hover:text-blue-300">
            <Phone size={12} /> +49 40 123 456 789
          </a>
          <a href="mailto:info@stahlwerk-bremer.de" className="flex items-center gap-1 hover:text-blue-300">
            <Mail size={12} /> info@stahlwerk-bremer.de
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">SW</span>
          </div>
          <div>
            <span className="font-bold text-gray-900 text-lg leading-none">StahlWerk</span>
            <span className="block text-blue-600 text-xs font-medium leading-none">Bremer GmbH</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith(link.href)
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link href="/warenkorb" className="relative">
            <Button variant="ghost" size="icon" aria-label="Warenkorb">
              <ShoppingCart size={20} />
              {anzahlItems > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-blue-600">
                  {anzahlItems}
                </Badge>
              )}
            </Button>
          </Link>

          <Link href="/anfrage" className="hidden md:block">
            <Button size="sm" variant="outline">Angebot anfragen</Button>
          </Link>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className="md:hidden inline-flex items-center justify-center rounded-md w-9 h-9 hover:bg-accent hover:text-accent-foreground">
              <Menu size={20} />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-lg font-medium text-gray-800 hover:text-blue-600 py-2 border-b"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/anfrage" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full mt-4">Angebot anfragen</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
