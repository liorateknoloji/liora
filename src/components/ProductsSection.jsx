// src/components/ProductsSection.jsx
import React from "react";
import "../css/ProductsSection.css";
import {
  FaCashRegister,
  FaDesktop,
  FaBarcode,
  FaPrint,
  FaStore,
  FaUtensils,
} from "react-icons/fa";

const PRODUCT_CARDS = [
  {
    title: "Yazarkasa POS Cihazları",
    desc: "Mobil ve masaüstü kullanıma uygun, GİB onaylı yazarkasa POS çözümleri.",
    Icon: FaCashRegister,
  },
  {
    title: "Dokunmatik POS Bilgisayarlar",
    desc: "Market, kafe ve restoranlar için endüstriyel dokunmatik POS bilgisayarlar.",
    Icon: FaDesktop,
  },
  {
    title: "Barkod Sistemleri",
    desc: "Hızlı ürün okuma, stok ve saha operasyonları için barkod çözümleri.",
    Icon: FaBarcode,
  },
  {
    title: "Yazıcı Sistemleri",
    desc: "80mm fiş yazıcı, termal etiket ve adisyon yazıcı çözümleri.",
    Icon: FaPrint,
  },
  {
    title: "Perakende Yazılımları",
    desc: "Market ve mağazalar için hızlı satış ve stok takip yazılımları.",
    Icon: FaStore,
  },
  {
    title: "Cafe & Restoran Sistemleri",
    desc: "Sipariş, masa yönetimi ve online yemek platformu entegrasyonları.",
    Icon: FaUtensils,
  },
];

export default function ProductsSection() {
  return (
    <section className="products" id="urunlerimiz">
      <div className="products-inner">
        <header className="products-head">
          <h2>Ürün ve Sistemlerimiz</h2>
          <p>
            İşletmeniz için donanım, yazılım ve entegrasyonu tek yapıda
            sunuyoruz.
          </p>
        </header>

        <div className="products-grid">
          {PRODUCT_CARDS.map(({ title, desc, Icon }) => (
            <article className="p-card" key={title}>
              <div className="p-icon" aria-hidden="true">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
