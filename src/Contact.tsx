import { useState } from "react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import "./assets/Contact.scss";

export default function Contact() {
  useEffect(() => {
    document.title = "JegueHub - Contato";
  }, []);
  const [copiado, setCopiado] = useState(false);
  const emailComercial = "comercial@agenciacurta.com";

  function copiarEmail() {
    navigator.clipboard.writeText(emailComercial);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  return (
    <>
      <nav className="back-nav">
        <Link to="/" className="btn-voltar">
          ← Voltar
        </Link>
      </nav>

      <header className="top">
        <h1 id="titulo">Redes e Contato</h1>
      </header>

      <main className="contact-main">
        <section className="contact-card">
          <p className="contact-desc">
            Acompanhe o <strong>Jegue</strong> nas redes sociais oficiais ou use
            o e-mail abaixo para assuntos profissionais e parcerias:
          </p>

          <div className="social-links">
            <a
              href="https://www.youtube.com/@Jazzghost"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              YouTube Oficial (@Jazzghost)
            </a>

            <a
              href="https://www.instagram.com/julianoab/"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              Instagram (@julianoab)
            </a>

            <a
              href="https://x.com/Jazzghost1"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              X / Twitter (@Jazzghost1)
            </a>
          </div>

          <div className="email-box">
            <span>Contato Comercial:</span>
            <button type="button" onClick={copiarEmail} className="copy-btn">
              {copiado ? "E-mail copiado! ✔" : emailComercial}
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
