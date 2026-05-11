// src/components/Hero.jsx
import React from "react";
import "../css/Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        {/* SOL */}
        <div className="hero-left">
          <h1 className="hero-title">
            İşletmeniz için
            <br />
            Akıllı POS
            <br />
            Sistemleri
          </h1>

          <p className="hero-desc">
            Donanım, yazılım ve
            <br />
            entegrasyonu tek sistemde
            <br />
            birleştiren POS çözümleri.
          </p>

          <button
            className="cta-btn"
            onClick={() => {
              const phone = "905330530637";
              const text = encodeURIComponent(
                "Merhaba, Ürünler hakkında teklif almak istiyorum.",
              );
              window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
            }}
          >
            Teklif Al
          </button>
        </div>

        {/* SAĞ */}
        <div className="hero-right">
          <div className="hero-device-wrap">
            {/* Alttaki büyük cihaz */}
            <img
              className="hero-device hero-device--big"
              src="/images/hero/pos-tablet.png"
              alt="POS Tablet"
              draggable="false"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
