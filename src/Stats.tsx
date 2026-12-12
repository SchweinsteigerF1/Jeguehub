import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./assets/Stats.scss";

const CHANNEL_ID = "UCIXguhHCl8eDTkXpEuiGPUA";

interface CanalStats {
  inscritos: number;
  visualizacoes: number;
  videos: number;
  aoVivo: boolean;
}

export default function Stats() {
  const [stats, setStats] = useState<CanalStats | null>(null);

  useEffect(() => {
    const apiUrl = [
      "https://mixerno.space",
      "api",
      "youtube-channel-counter",
      "user",
      CHANNEL_ID,
    ].join("/");

    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) throw new Error("Falha na resposta");
        return res.json();
      })
      .then((data) => {
        const subs = data.counts?.find(
          (c: any) => c.value === "subscribers",
        )?.count;
        const views = data.counts?.find((c: any) => c.value === "views")?.count;
        const videos = data.counts?.find(
          (c: any) => c.value === "videos",
        )?.count;

        setStats({
          inscritos: Number(subs) || 25451798,
          visualizacoes: Number(views) || 12164444268,
          videos: Number(videos) || 6533,
          aoVivo: Boolean(subs),
        });
      })
      .catch(() => {
        setStats({
          inscritos: 25451798,
          visualizacoes: 12164444268,
          videos: 6533,
          aoVivo: false,
        });
      });
  }, []);

  const formatarNumero = (num: number) => num.toLocaleString("pt-BR");

  // Calcula automaticamente o próximo milhão (ex: 22.600.000 -> 23.000.000)
  const passoMeta = 1_000_000;
  const proximaMeta = stats
    ? (Math.floor(stats.inscritos / passoMeta) + 1) * passoMeta
    : 23_000_000;
  const faltamInscritos = stats ? proximaMeta - stats.inscritos : 0;
  const progressoPorcentagem = stats
    ? ((stats.inscritos % passoMeta) / passoMeta) * 100
    : 0;
  useEffect(() => {
    document.title = "JegueHub - Estatísticas";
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
          <h1 id="titulo">Estatísticas do Canal</h1>
        </div>
      </header>

      <main className="stats-main">
        {!stats ? (
          <p className="loading-text">Carregando números do Jegue...</p>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <svg
                  className="stat-icon"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <h2>Inscritos</h2>
                <p className="stat-number">{formatarNumero(stats.inscritos)}</p>
              </div>

              <div className="stat-card">
                <svg
                  className="stat-icon"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <h2>Visualizações Totais</h2>
                <p className="stat-number">
                  {formatarNumero(stats.visualizacoes)}
                </p>
              </div>

              <div className="stat-card">
                <svg
                  className="stat-icon"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <h2>Vídeos Publicados</h2>
                <p className="stat-number">{formatarNumero(stats.videos)}</p>
              </div>
            </div>

            {/* Card de Meta Automática */}
            <div className="goal-card">
              <div className="goal-header">
                <svg
                  className="goal-icon"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
                <p className="goal-text">
                  Faltam <strong>{formatarNumero(faltamInscritos)}</strong>{" "}
                  inscritos para{" "}
                  <strong>{proximaMeta / 1_000_000} milhões</strong>
                  <br />
                  <a
                    href={`${["https://youtube.com", "channel", CHANNEL_ID].join("/")}?sub_confirmation=1`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="subscribe-link"
                  >
                    Se inscreva no canal!
                  </a>
                </p>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progressoPorcentagem}%` }}
                />
              </div>
            </div>

            <p className="stats-status">
              <span
                className={`status-dot ${stats.aoVivo ? "online" : "offline"}`}
              />
              {stats.aoVivo
                ? "Dados atualizados em tempo real"
                : "Números aproximados do canal"}
            </p>
          </>
        )}
      </main>
    </>
  );
}
