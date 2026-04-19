export default function DatenschutzPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Datenschutzerklärung</h1>
      <div className="space-y-6 text-gray-700 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Verantwortlicher</h2>
          <p>
            StahlWerk Bremer GmbH, Hafenstraße 42, 20359 Hamburg.
            Kontakt: info@stahlwerk-bremer.de
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Erhobene Daten</h2>
          <p>
            Wir erheben personenbezogene Daten nur, wenn Sie uns diese aktiv mitteilen
            (z.B. im Kontaktformular oder bei der Bestellung). Dazu gehören Name,
            E-Mail-Adresse, Telefonnummer und Lieferadresse.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Verwendung der Daten</h2>
          <p>
            Ihre Daten werden ausschließlich zur Abwicklung von Anfragen und Bestellungen
            sowie zur Kommunikation mit Ihnen verwendet. Eine Weitergabe an Dritte erfolgt
            nicht, außer an Zahlungsdienstleister (Stripe) im Rahmen der Kaufabwicklung.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Cookies</h2>
          <p>
            Diese Website verwendet technisch notwendige Cookies für den Warenkorb.
            Es werden keine Tracking- oder Werbe-Cookies eingesetzt.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung
            der Verarbeitung Ihrer Daten sowie das Recht auf Datenübertragbarkeit.
            Wenden Sie sich dazu an: info@stahlwerk-bremer.de
          </p>
        </section>
      </div>
    </div>
  );
}
