import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./assets/About.scss";

import Jazz1 from "./assets/jazz1.jpeg";
import Jazz2 from "./assets/jazz2.jpeg";
import Jazz3 from "./assets/jazz3.jpeg";
import Jazz4 from "./assets/jazz4.jpeg";
import Jegue from "./assets/jegue.jpeg";

const fotosNormais = [Jazz1, Jazz2, Jazz3, Jazz4];

export default function About() {
  const [fotoAtual, setFotoAtual] = useState(Jazz1);

  useEffect(() => {
    document.title = "JegueHub - Sobre";
  }, []);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setFotoAtual((anterior) => {
        // 15% de chance de aparecer o jegue (desde que já não seja o jegue)
        if (Math.random() < 0.15 && anterior !== Jegue) {
          return Jegue;
        }

        // Filtra a foto atual para nunca repetir a mesma imagem seguida
        const opcoes = fotosNormais.filter((foto) => foto !== anterior);
        const indiceAleatorio = Math.floor(Math.random() * opcoes.length);
        return opcoes[indiceAleatorio];
      });
    }, 3000); // Tempo fixo de 3 segundos

    return () => clearInterval(intervalo);
  }, []);

  return (
    <>
      <nav className="back-nav">
        <Link to="/" className="btn-voltar">
          ← Voltar
        </Link>
      </nav>

      <header className="top">
        <div className="top-container">
          <h1 id="titulo">Sobre o Jazzghost</h1>
        </div>
      </header>

      <main className="about-main">
        <section className="about-card">
          <div className="photo-box">
            <img
              key={fotoAtual}
              id="jazz-photo"
              src={fotoAtual}
              alt={
                fotoAtual === Jegue
                  ? "Um jegue literalmente!"
                  : "Foto do Jazzghost"
              }
            />
          </div>

          <div className="bio-box">
            <h2>Quem é o Jegue?</h2>
            <p>
              Juliano, mais conhecido por toda a internet como{" "}
              <strong>Jazzghost</strong>, é um dos maiores criadores de conteúdo
              de jogos do Brasil. Com seu humor único, edição cheia de memes e
              muita criatividade, ele conquistou milhões de inscritos
              transformando qualquer jogo em uma aventura hilária.
            </p>
            <p>
              Famoso principalmente pelas suas séries épicas de{" "}
              <strong>Minecraft</strong> — como <em>Fuga Impossível</em>,{" "}
              <em>Esconde-Esconde</em>, construções gigantes e desafios com mods
              —, o canal também é marcado por clássicos como <em>Roblox</em>,{" "}
              <em>Among Us</em> e vários jogos de terror que rendem ótimos
              sustos.
            </p>
            <p>
              E de onde vem o apelido? Entre uma jogada genial e outra nem
              tanto, a própria comunidade carinhosamente batizou o Jazz de{" "}
              <strong>"Jegue"</strong> — um título que ele abraçou com bom humor
              e que virou a marca registrada mais amada do canal!
            </p>

            <h2>Criatividade e Diversão</h2>
            <p>
              Seja construindo cidades inteiras bloco por bloco, tentando
              escapar de prisões impossíveis ou gritando de susto em algum jogo
              indie bizarro, o estilo do canal é inconfundível: pura energia,
              criatividade sem limites e boas risadas garantidas todos os dias.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
