import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../css/Header.css";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const mobileMenuRef = useRef(null);

  const handleLogoClick = (e) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
    }

    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // mobil menü: dışarı tıkla / ESC ile kapat
  useEffect(() => {
    const onDown = (e) => {
      if (!mobileMenuRef.current) return;
      if (!mobileMenuRef.current.contains(e.target)) setMobileMenuOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  // Route değişince mobil menüyü kapat
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`header ${isScrolled ? "header-scrolled" : ""}`}>
      <div className="header-inner">
        {/* LOGO */}
        <div className="logo">
          <a href="/" className="logo-text" onClick={handleLogoClick}>
            LİORA
          </a>
        </div>

        {/* DESKTOP NAV (AYNI KALDI) */}
        <nav className="nav">
          <Link className="nav-link" to="/">
            Anasayfa
          </Link>
          <Link className="nav-link" to="/urunler">
            Ürünlerimiz
          </Link>
          <Link className="nav-link" to="/hakkimizda">
            Hakkımızda
          </Link>
          <Link className="nav-link" to="/iletisim">
            İletişim
          </Link>
        </nav>

        {/* MOBILE: HİZMETLERİMİZ DROPDOWN */}
        <div className="mobile-services" ref={mobileMenuRef}>
          <button
            className={`mobile-menu-btn ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="Hizmetlerimiz menüsü"
          >
            <span className="burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="mobile-menu-text">Hizmetlerimiz</span>
          </button>

          <div className={`mobile-menu ${mobileMenuOpen ? "show" : ""}`}>
            <Link className="mobile-item" to="/urunler">
              Ürünlerimiz
            </Link>
            <Link className="mobile-item" to="/hakkimizda">
              Hakkımızda
            </Link>
            <Link className="mobile-item" to="/iletisim">
              İletişim
            </Link>
          </div>
        </div>

        {/* TEKLİF AL */}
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

      <div className="header-line"></div>
    </header>
  );
}
