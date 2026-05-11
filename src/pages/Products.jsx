import { useMemo, useState } from "react";
import "../css/pages/Products.css";

/* =========================
   KATEGORİLER
========================= */
const CATEGORIES = [
  {
    id: "yazarkasa-pos",
    title: "Yazarkasa POS Cihazlar",
    desc: "Yeni nesil yazarkasa POS çözümleri ile hızlı satış ve güvenli ödeme.",
    theme: "light",
  },
  {
    id: "barkodlu-satis-ekipman",
    title: "Barkodlu Satış Ekipmanları",
    desc: "Barkod okuyucu, para çekmecesi ve satış süreçlerini hızlandıran ekipmanlar.",
    theme: "red",
  },
  {
    id: "dokunmatik-pos",
    title: "Dokunmatik POS Cihazları",
    desc: "Dokunmatik ekranlı POS çözümleri ile pratik ve şık kullanım.",
    theme: "light",
  },
  {
    id: "etiket-fis-yazici",
    title: "Etiket / Fiş Yazıcı",
    desc: "Etiket ve fiş yazıcı çözümleri ile hızlı ve net çıktı.",
    theme: "red",
  },
];

/* =========================
   ÜRÜNLER (senin attıklarına göre)
   img: public/images/urunler/... altında olmalı
========================= */
export const PRODUCTS = [
  // ===== Yazarkasa POS (senin klasörde çok ürün var, hepsini ekledim)
  {
    id: "hugin-tiger-t300-4g",
    category: "yazarkasa-pos",
    name: "Hugin Tiger T300 4G",
    short: "4G destekli yazarkasa POS çözümü.",
    img: "/images/urunler/yazarkasa-pos/hugin-tiger-t300-4g.jpg",
    details: ["4G bağlantı", "Hızlı satış", "Güvenli ödeme"],
  },
  {
    id: "hugin-yeni-nesil",
    category: "yazarkasa-pos",
    name: "Hugin Yeni Nesil Yazarkasa POS",
    short: "Yeni nesil ödeme ve satış deneyimi.",
    img: "/images/urunler/yazarkasa-pos/hugin-yeni-nesil.jpg",
    details: ["Yeni nesil", "Pratik kullanım", "Dayanıklı yapı"],
  },
  {
    id: "ingenico-move-5000f",
    category: "yazarkasa-pos",
    name: "Ingenico Move 5000F",
    short: "Taşınabilir yazarkasa POS çözümü.",
    img: "/images/urunler/yazarkasa-pos/ingenico-move-5000f.jpg",
    details: ["Taşınabilir", "Hızlı işlem", "Geniş kullanım"],
  },
  {
    id: "inpos-m530",
    category: "yazarkasa-pos",
    name: "Inpos M530",
    short: "Kompakt ve güçlü yazarkasa POS cihazı.",
    img: "/images/urunler/yazarkasa-pos/inpos-m530.jpg",
    details: ["Kompakt", "Kolay kurulum", "Hızlı satış"],
  },
  {
    id: "paygo-sp630",
    category: "yazarkasa-pos",
    name: "Paygo SP630",
    short: "Güvenilir ödeme ve satış çözümü.",
    img: "/images/urunler/yazarkasa-pos/paygo-sp630.jpg",
    details: ["Güvenilir", "Hızlı kullanım", "İşletmelere uygun"],
  },
  {
    id: "pax-a910-sf-android",
    category: "yazarkasa-pos",
    name: "PAX A910 SF Android",
    short: "Android tabanlı modern yazarkasa POS.",
    img: "/images/urunler/yazarkasa-pos/pax-a910-sf-android.jpg",
    details: ["Android", "Dokunmatik", "Temassız ödeme"],
  },
  {
    id: "propay-p1000",
    category: "yazarkasa-pos",
    name: "ProPay P1000",
    short: "İşletmeler için pratik yazarkasa POS çözümü.",
    img: "/images/urunler/yazarkasa-pos/propay-p1000.jpg",
    details: ["Pratik", "Dayanıklı", "Hızlı işlem"],
  },

  // ===== Barkodlu Satış Ekipmanları (attıklarına göre)
  {
    id: "metal-para-cekmecesi-1",
    category: "barkodlu-satis-ekipman",
    name: "Metal 5 Bölmeli Para Çekmecesi",
    short: "Dayanıklı metal kasa, güvenli çekmece.",
    img: "/images/urunler/barkodlu-satis-ekipman/metal-para-cekmecesi-1.jpg",
    details: ["5 bölmeli", "Metal gövde", "Güvenli kullanım"],
  },
  {
    id: "metal-para-cekmecesi-2",
    category: "barkodlu-satis-ekipman",
    name: "Metal 5 Bölmeli Para Çekmecesi (Model 2)",
    short: "Perakende için uygun metal para çekmecesi.",
    img: "/images/urunler/barkodlu-satis-ekipman/metal-para-cekmecesi-2.jpg",
    details: ["5 bölmeli", "Sağlam yapı", "Kolay bağlantı"],
  },
  {
    id: "performax-pr52-kablosuz-1",
    category: "barkodlu-satis-ekipman",
    name: "Performax PR-52 2D Kablosuz Barkod Okuyucu",
    short: "Kablosuz kullanım, hızlı okuma.",
    img: "/images/urunler/barkodlu-satis-ekipman/performax-pr52-kablosuz-1.jpg",
    details: ["2D destek", "Kablosuz", "Hızlı tarama"],
  },
  {
    id: "performax-pr52-kablosuz-2",
    category: "barkodlu-satis-ekipman",
    name: "Performax PR-52 2D Kablosuz (Set)",
    short: "Alıcı ünite ile kablosuz barkod çözümü.",
    img: "/images/urunler/barkodlu-satis-ekipman/performax-pr52-kablosuz-2.jpg",
    details: ["2D destek", "Alıcı ünite", "Stabil bağlantı"],
  },
  {
    id: "pos-cihazi-standlari",
    category: "barkodlu-satis-ekipman",
    name: "POS Cihazı Standları",
    short: "Masaüstü sabit kullanım için stand çözümleri.",
    img: "/images/urunler/barkodlu-satis-ekipman/pos-cihazi-standlari.jpg",
    details: ["Sabit kullanım", "Şık tasarım", "Pratik yerleşim"],
  },
  {
    id: "vp6600-2d-2",
    category: "barkodlu-satis-ekipman",
    name: "VP 6600 2D Masaüstü (Model 2)",
    short: "Yoğun kullanım için ideal barkod okuyucu.",
    img: "/images/urunler/barkodlu-satis-ekipman/vp6600-2.jpg",
    details: ["Yoğun kullanım", "Dayanıklı", "Hızlı tarama"],
  },
  {
    id: "vp6600-2d-3",
    category: "barkodlu-satis-ekipman",
    name: "VP 6600 2D Masaüstü (Model 3)",
    short: "Geniş açıyla hızlı okuma deneyimi.",
    img: "/images/urunler/barkodlu-satis-ekipman/vp6600-3.jpg",
    details: ["Geniş açı", "Hızlı okuma", "Kolay kullanım"],
  },

  // ===== Dokunmatik POS (sende 4 görsel var ama sen 2 ürün olacak dedin)
  {
    id: "flexypos-tek-ekran",
    category: "dokunmatik-pos",
    name: "FlexyPOS Tek Ekran",
    short: "Şık tasarım, dokunmatik hızlı kullanım.",
    img: "/images/urunler/dokunmatik-pos/flexypos-tek.jpg",
    details: ["Tek ekran", "Dokunmatik", "Modern tasarım"],
  },
  {
    id: "flexypos-cift-ekran",
    category: "dokunmatik-pos",
    name: "FlexyPOS Çift Ekran",
    short: "Müşteri ekranlı profesyonel POS çözümü.",
    img: "/images/urunler/dokunmatik-pos/flexypos-cift.jpg",
    details: ["Çift ekran", "Müşteri ekranı", "Yüksek performans"],
  },

  // ===== Etiket / Fiş Yazıcı (2 ürün var)
  {
    id: "tiwox-rp820",
    category: "etiket-fis-yazici",
    name: "Tiwox RP-820 Fiş Yazıcı",
    short: "Hızlı ve dayanıklı termal fiş yazıcı.",
    img: "/images/urunler/etiket-fis-yazici/tiwox-rp820.jpg",
    details: ["Termal baskı", "Hızlı çıktı", "POS uyumlu"],
  },
  {
    id: "xprinter-termal-etiket",
    category: "etiket-fis-yazici",
    name: "Xprinter Termal Etiket Yazıcı",
    short: "Etiket baskı için pratik ve hızlı çözüm.",
    img: "/images/urunler/etiket-fis-yazici/xprinter-termal-etiket.jpg",
    details: ["Etiket baskı", "Termal", "Kolay kurulum"],
  },
];

export default function Products() {
  const [activeId, setActiveId] = useState(null);

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeId),
    [activeId],
  );

  return (
    <main className="products-page">
      <section className="products-hero">
        <div className="products-hero-inner">
          <h1>Ürünler</h1>
          <p>
            Ürünleri kategorilere göre inceleyin. Detay’a tıklayınca aynı
            sayfada açılan ekranda bilgileri göreceksiniz.
          </p>
        </div>
      </section>

      {CATEGORIES.map((cat) => {
        const items = PRODUCTS.filter((p) => p.category === cat.id);

        return (
          <section
            key={cat.id}
            className={`product-section ${
              cat.theme === "red" ? "is-red" : "is-light"
            }`}
          >
            <div className="product-section-inner">
              <header className="product-section-head">
                <h2>{cat.title}</h2>
                <p>{cat.desc}</p>
              </header>

              <div className="product-grid">
                {items.map((p) => (
                  <article className="product-card" key={p.id}>
                    <div className="product-card-img">
                      <img src={p.img} alt={p.name} />
                    </div>

                    <div className="product-card-body">
                      <h3>{p.name}</h3>
                      <p>{p.short}</p>

                      <button
                        className="product-detail-btn"
                        onClick={() => setActiveId(p.id)}
                      >
                        Detay
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* ===== MODAL / OVERLAY ===== */}
      {activeProduct && (
        <div className="pd-overlay" onClick={() => setActiveId(null)}>
          <div className="pd-modal" onClick={(e) => e.stopPropagation()}>
            <button className="pd-close" onClick={() => setActiveId(null)}>
              ✕
            </button>

            <div className="pd-grid">
              <div className="pd-img">
                <img src={activeProduct.img} alt={activeProduct.name} />
              </div>

              <div className="pd-info">
                <h2>{activeProduct.name}</h2>
                <p className="pd-short">{activeProduct.short}</p>

                <ul>
                  {activeProduct.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <a
                  className="pd-cta"
                  href="https://wa.me/905330530637"
                  target="_blank"
                  rel="noreferrer"
                >
                  Teklif Al (WhatsApp)
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
