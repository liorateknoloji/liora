import React from "react";
import "../css/FeaturesSplit.css";

const FEATURES = [
  {
    title: "Güçlü ve Uyumlu Sistemler",
    desc: "Farklı marka POS cihazlarıyla uyumlu, stabil ve hızlı satış altyapısı.",
  },
  {
    title: "Hızlı Kurulum & Eğitim",
    desc: "Kurulum, kullanım eğitimi ve satış sonrası destek ile yanınızdayız.",
  },
  {
    title: "Online Sipariş Entegrasyonları",
    desc: "Trendyol Yemek, Getir, Yemeksepeti ve benzeri platformlarla tam uyum.",
  },
  {
    title: "Tek Çatı Altında Çözüm",
    desc: "Donanım, yazılım, entegrasyon ve destek süreçlerinin tamamı tek sistemde.",
  },
];

export default function FeaturesSplit() {
  return (
    <section className="fs" id="hakkimizda">
      <div className="fs-inner">
        <div className="fs-left">
          <h2>İşletmenizi Dijitalde Güçlendiriyoruz</h2>
          <p>
            POS donanımı, satış yazılımları ve entegrasyon çözümleriyle
            işletmenizin tüm satış süreçlerini tek sistemde yönetmenizi
            sağlıyoruz.
          </p>

          <button
            className="fs-btn"
            onClick={() => {
              window.location.href = "tel:+905330530637";
            }}
          >
            Bizimle İletişime Geç
          </button>
        </div>

        <div className="fs-right">
          {FEATURES.map((f, i) => (
            <div className="fs-item" key={i}>
              <span className="fs-dot" />
              <div className="fs-txt">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
