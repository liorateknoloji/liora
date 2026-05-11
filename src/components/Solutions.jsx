import React from "react";
import "../css/Solutions.css";

const SOLUTIONS = [
  {
    title: "Market & Bakkal",
    desc: "Hızlı barkodlu satış, stok takibi ve fiş/etiket entegrasyonu sunan pratik POS çözümleri.",
    items: ["Barkod Satış", "Stok Takibi", "Hızlı Fiş Kesme"],
  },
  {
    title: "Cafe & Restoran",
    desc: "Masa, sipariş ve adisyon yönetimini kolaylaştıran restoran POS sistemleri.",
    items: ["Masa & Sipariş", "Mutfak Entegrasyonu", "Paket Servis"],
  },
  {
    title: "Dokunmatik POS Bilgisayarlar",
    desc: "Yoğun kullanıma uygun, hızlı ve dayanıklı dokunmatik POS bilgisayarlar.",
    items: ["Endüstriyel Tasarım", "Hızlı İşlem", "7/24 Uzman Destek"],
  },
  {
    title: "POS Entegrasyon & Özel Yazılımlar",
    desc: "Online sipariş platformlarıyla tam uyumlu özel entegrasyon ve yazılım çözümleri.",
    items: ["Online Sipariş", "Platform Entegrasyonu", "Tek Panel Yönetimi"],
  },
];

export default function Solutions() {
  return (
    <section className="sol">
      <div className="sol-inner">
        <div className="sol-left">
          <h2>
            İşletmenize Uygun
            <br />
            POS Çözümü
          </h2>
          <p>
            Her işletmenin ihtiyacı farklıdır. Size uygun sistemi senaryonuza
            göre kurguluyoruz.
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

        <div className="sol-grid">
          {SOLUTIONS.map((s, i) => (
            <div className="sol-card" key={i}>
              <h3>{s.title}</h3>
              <p className="sol-desc">{s.desc}</p>

              <ul className="sol-list">
                {s.items.map((x, idx) => (
                  <li key={idx}>
                    <span className="sol-bullet" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
