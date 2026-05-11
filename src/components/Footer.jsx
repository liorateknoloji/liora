import React from "react";
import "../css/Footer.css";

export default function Footer() {
  return (
    <footer className="f">
      <div className="f-inner">
        <div className="f-brand">
          <h2>LİORA</h2>
          <p>Dijital çözümlerle markanı büyütür.</p>
        </div>

        <div className="f-col">
          <h4>Menü</h4>
          <a href="#top">Anasayfa</a>
          <a href="#urunlerimiz">Ürünlerimiz</a>
          <a href="#hakkimizda">Hakkımızda</a>
          <a href="#iletisim">İletişim</a>
        </div>

        <div className="f-col">
          <h4>Hizmetler</h4>
          <a href="#urunlerimiz">POS Sistemleri</a>
          <a href="#urunlerimiz">Yazılım Çözümleri</a>
          <a href="#urunlerimiz">Entegrasyon</a>
          <a href="#iletisim">Teknik Destek</a>
        </div>

        <div className="f-col">
          <h4>İletişim</h4>
          <a href="mailto:info@liora.com">info@liora.com</a>

          <div className="f-social">
            <a href="#" aria-label="Instagram">
              IG
            </a>
            <a href="#" aria-label="LinkedIn">
              IN
            </a>
          </div>
        </div>
      </div>

      <div className="f-bottom">
        <span>© {new Date().getFullYear()} LİORA. Tüm hakları saklıdır.</span>
      </div>
    </footer>
  );
}
