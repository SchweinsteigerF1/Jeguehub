import { Link } from "react-router-dom";
import Jazz from "./assets/profile.jpeg";
import "./assets/home.scss";

export default function Home() {
  return (
    <>
      <header className="header-top">
        <h1>JegueHub</h1>

        <div className="jazz-div-top">
          <img id="logo" src={Jazz} alt="Logo do canal do Jazzghost" />
        </div>

        <div className="text-top-container">
          <h3>O site oficial do jegue mais amado do Brasil! Vulgo Jazzghost</h3>
        </div>
      </header>

      <hr />

      <main>
        <div className="buttons">
          <Link to="/about" className="btn">
            Sobre
          </Link>
          <Link to="/videos" className="btn">
            Vídeos
          </Link>
          <Link to="/estatisticas" className="btn">
            Estatisticas
          </Link>
          <Link to="/contatos" className="btn">
            Contato
          </Link>
          <Link to="/creditos" className="btn">
            Créditos
          </Link>
        </div>
      </main>
      <footer>
        <p>Schweinsteiger-F</p>
        <p>Prototipo não oficial do site</p>
      </footer>
    </>
  );
}
