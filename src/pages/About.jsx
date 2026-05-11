import "../css/pages/About.css";

export default function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <h1>Hakkımızda</h1>
          <p>
            Liora; POS sistemleri, teknik çözümler ve dijital altyapılar
            alanında işletmelere modern ve sürdürülebilir teknoloji çözümleri
            sunar.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="about-wrap">
        <div className="about-section">
          <h2>Biz Kimiz?</h2>
          <p>
            Liora, işletmelerin ihtiyaçlarına uygun çözümler geliştirerek
            teknolojiyi bir yük değil, avantaj haline getirir. Kurulumdan
            entegrasyona, teknik destekten dijital çözümlere kadar uçtan uca
            hizmet verir.
          </p>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <h3>Misyonumuz</h3>
            <p>
              İşletmelere sade, güvenilir ve sürdürülebilir teknoloji çözümleri
              sunmak.
            </p>
          </article>

          <article className="about-card">
            <h3>Vizyonumuz</h3>
            <p>
              Türkiye genelinde güvenilen, tercih edilen bir teknoloji çözüm
              ortağı olmak.
            </p>
          </article>
        </div>

        <div className="about-why">
          <h2>Neden Liora?</h2>

          <div className="about-list">
            <div className="about-list-item">
              <span>İşletmeye özel yaklaşım</span>
              <p>
                İhtiyaca göre doğru çözümü seçer, kurulumu eksiksiz yaparız.
              </p>
            </div>

            <div className="about-list-item">
              <span>Hızlı destek</span>
              <p>Sorunları hızlı çözer, iş kaybını minimuma indiririz.</p>
            </div>

            <div className="about-list-item">
              <span>Şeffaf süreç</span>
              <p>
                Fiyatlandırma ve süreç adımlarında net ve anlaşılır ilerleriz.
              </p>
            </div>

            <div className="about-list-item">
              <span>Güncel teknoloji</span>
              <p>Modern altyapılar ve güncel entegrasyonlarla yanınızdayız.</p>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <div className="about-cta-inner">
            <h2>Teklif almak ister misiniz?</h2>
            <p>İhtiyacınızı yazın, size en uygun çözümü hızlıca paylaşalım.</p>
            <a
              className="about-cta-btn"
              href="https://wa.me/905330530637"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp’tan Yaz
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
