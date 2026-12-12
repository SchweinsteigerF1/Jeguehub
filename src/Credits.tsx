import { Link } from "react-router-dom";
import "./assets/Credits.scss";
import { useEffect } from "react";

export default function Credits() {
  useEffect(() => {
    document.title = "JegueHub - Creditos";
  }, []);
  return (
    <>
      <nav className="back-nav">
        <Link to="/" className="btn-voltar">
          ← Voltar
        </Link>
      </nav>

      <header className="top">
        <h1 id="titulo">Créditos</h1>
      </header>

      <main className="credits-main">
        <section className="credits-card">
          <div className="credit-block">
            <h2>Desenvolvimento & Design</h2>
            <p>
              Idealizado, programado e estilizado por{" "}
              <strong>Schweinsteiger-F</strong>.
            </p>
          </div>

          <div className="credit-block">
            <h2>Sobre o Projeto</h2>
            <p>
              Plataforma oficial dedicada ao canal <strong>Jazzghost</strong>{" "}
              (Juliano), reunindo história, vídeos recentes e canais oficiais de
              contato em um só lugar.
            </p>
          </div>

          <div className="credit-block">
            <h2>Tecnologias Utilizadas</h2>
            <div className="tech-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>React Router</span>
              <span>Sass (SCSS)</span>
              <span>Vite</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
