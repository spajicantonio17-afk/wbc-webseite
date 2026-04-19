export default function ImpressumPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Impressum</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Angaben gemäß § 5 TMG</h2>
          <p>
            StahlWerk Bremer GmbH<br />
            Hafenstraße 42<br />
            20359 Hamburg<br />
            Deutschland
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Kontakt</h2>
          <p>
            Telefon: +49 40 123 456 789<br />
            E-Mail: info@stahlwerk-bremer.de
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Handelsregister</h2>
          <p>
            Registergericht: Amtsgericht Hamburg<br />
            Registernummer: HRB 123456
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Umsatzsteuer-ID</h2>
          <p>USt-ID gemäß § 27a UStG: DE123456789</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Geschäftsführung</h2>
          <p>Klaus Bremer</p>
        </section>
      </div>
    </div>
  );
}
