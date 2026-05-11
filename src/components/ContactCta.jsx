// src/components/ContactCta.jsx
import React from "react";
import "../css/ContactCta.css";

export default function ContactCta() {
  return (
    <section className="contact-cta" id="iletisim">
      <div className="contact-cta-inner">
        <h2>İşletmeniz için Doğru POS Çözümünü Birlikte Belirleyelim</h2>
        <p>
          İhtiyacınıza uygun POS cihazı, yazılım ve entegrasyon çözümleri için
          bizimle iletişime geçin. İşletmenize özel sistemi birlikte kuralım.
        </p>

        <button
          className="contact-cta-btn"
          onClick={() => {
            window.location.href = "tel:+905330530637";
          }}
        >
          Bizimle İletişime Geç
        </button>
      </div>
    </section>
  );
}
