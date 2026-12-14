import { Link } from "react-router-dom";
import "./assets/NotFound.scss";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title = "JegueHub - Página desaparecida";
  }, []);
  return (
    <main className="not-found">
      <header className="not-found__header">
        <Link to="/" className="not-found__logo">
          JegueHub
        </Link>
        <span className="not-found__status">ANOMALIA DETECTADA</span>
      </header>

      <section className="not-found__content">
        <p className="not-found__code">ERRO 404</p>

        <h1>Acho que tem uma anomalia aqui...</h1>

        <p className="not-found__description">
          A página que você está procurando não foi encontrada. Talvez ela tenha
          ido dar uma volta por aí.
        </p>

        <Link to="/" className="not-found__button">
          Voltar para o início <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
