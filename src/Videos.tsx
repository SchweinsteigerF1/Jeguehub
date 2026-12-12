import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./assets/Videos.scss";

interface VideoItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail: string;
}

const CHANNEL_ID = "UCIXguhHCl8eDTkXpEuiGPUA";

// Monte o caminho do YouTube separadamente para não ser cortado:
const ytBase = "https://www.youtube.com";
const ytPath = "/feeds/videos.xml?channel_id=" + CHANNEL_ID;
const YOUTUBE_FEED = ytBase + ytPath;

// Monte a URL da API conforme o exemplo 'app.js' da página:
const apiBase = "https://rss2json.com";
const apiPath = "/v1/api.json";
const params = new URLSearchParams({ rss_url: YOUTUBE_FEED });

const RSS_URL = `${apiBase}${apiPath}?${params}`;

export default function Videos() {
  useEffect(() => {
    document.title = "JegueHub - Vídeos";
  }, []);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch(RSS_URL)
      .then((res) => res.json())
      .then((dados) => {
        if (dados.items) {
          setVideos(dados.items);
        }
        setCarregando(false);
      })
      .catch(() => {
        setCarregando(false);
      });
  }, []);

  return (
    <>
      <nav className="back-nav">
        <Link to="/" className="btn-voltar">
          ← Voltar
        </Link>
      </nav>

      <header className="top">
        <h1 id="titulo">Últimos Vídeos</h1>
      </header>

      <main className="videos-main">
        {carregando ? (
          <p className="loading-text">Buscando os vídeos do Jegue...</p>
        ) : (
          <div className="videos-grid">
            {videos.map((video) => (
              <a
                key={video.link}
                href={video.link}
                target="_blank"
                rel="noreferrer"
                className="video-card"
              >
                <img src={video.thumbnail} alt={video.title} />
                <div className="video-info">
                  <h3>{video.title}</h3>
                  <span>
                    Postado em:{" "}
                    {new Date(video.pubDate).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
