import "../css/pages/Contact.css";

export default function Contact() {
  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <h1>İletişim</h1>
          <p>
            Bize kolayca ulaşın, ihtiyacınıza en uygun çözümü birlikte
            belirleyelim.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="contact-wrap">
        <div className="contact-card">
          <h2>İletişim Bilgileri</h2>

          <div className="contact-items">
            <div className="contact-item">
              <span className="contact-label">Telefon</span>
              <a className="contact-value" href="tel:+905330530637">
                +90 533 053 06 37
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">E-posta</span>
              <a
                className="contact-value"
                href="mailto:liorateknoloji@hotmail.com"
              >
                liorateknoloji@hotmail.com
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">Adres</span>
              <p className="contact-value">
                Çatma Mahallesi 1004 Sokak No: 5, Tosya / Kastamonu
              </p>
            </div>
          </div>

          <div className="contact-actions">
            <a
              className="contact-btn primary"
              href="https://wa.me/905330530637"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp’tan Yaz
            </a>

            <a className="contact-btn" href="tel:+905330530637">
              Ara
            </a>

            <a className="contact-btn" href="mailto:liorateknoloji@hotmail.com">
              E-posta Gönder
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
