// src/App.jsx
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import ContactCta from "./components/ContactCta";
import FeaturesSplit from "./components/FeaturesSplit";
import Solutions from "./components/Solutions";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <>
      <Header />
      <ScrollToTop />

      <Routes>
        {/* ANASAYFA */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ProductsSection />
              <ContactCta />
              <FeaturesSplit />
              <Solutions />
            </>
          }
        />

        {/* SAYFALAR */}
        <Route path="/urunler" element={<Products />} />
        <Route path="/urun/:id" element={<ProductDetail />} />
        <Route path="/hakkimizda" element={<About />} />
        <Route path="/iletisim" element={<Contact />} />

        {/* 404 */}
        <Route path="*" element={<div style={{ padding: 40 }}>404</div>} />
      </Routes>

      <Footer />
    </>
  );
}
