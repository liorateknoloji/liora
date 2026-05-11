import { useParams, Link } from "react-router-dom";
import "../css/pages/Products.css";
import { PRODUCTS } from "./Products";

export default function ProductDetail() {
  const { id } = useParams();

  const product = (PRODUCTS ?? []).find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <main className="products-page">
        <section className="products-hero">
          <div className="products-hero-inner">
            <h1>Ürün Bulunamadı</h1>
            <p>
              ID: <b>{id}</b>
            </p>
            <Link className="back-link" to="/urunler">
              Ürünlere Dön
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="products-page">
      <section className="products-hero">
        <div className="products-hero-inner">
          <h1>{product.name}</h1>
          <p>{product.short}</p>
          <Link className="back-link" to="/urunler">
            ← Ürünlere Dön
          </Link>
        </div>
      </section>

      <section className="detail-wrap">
        <div className="detail-grid">
          <div className="detail-img">
            <img src={product.img} alt={product.name} />
          </div>

          <div className="detail-info">
            <h2>Ürün Detayları</h2>
            <ul>
              {(product.details ?? []).map((d, i) => (
                <li key={`${d}-${i}`}>{d}</li>
              ))}
            </ul>

            <a
              className="detail-cta"
              href="https://wa.me/905330530637"
              target="_blank"
              rel="noreferrer"
            >
              Teklif Al (WhatsApp)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
