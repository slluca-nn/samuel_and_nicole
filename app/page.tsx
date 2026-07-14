"use client";

import { useEffect, useMemo, useState } from "react";
import { siteConfig } from "./site-config";

const WEDDING_DATE = new Date("2026-09-13T16:00:00-03:00");
const gallery = siteConfig.carouselPhotos;

function calculateCountdown() {
  const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    dias: Math.floor(distance / 86_400_000),
    horas: Math.floor((distance / 3_600_000) % 24),
    minutos: Math.floor((distance / 60_000) % 60),
    segundos: Math.floor((distance / 1_000) % 60),
  };
}

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [slide, setSlide] = useState(0);
  const [countdown, setCountdown] = useState(calculateCountdown);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(calculateCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSlide((current) => (current + 1) % gallery.length), 4800);
    return () => clearInterval(timer);
  }, []);

  const musicSrc = useMemo(
    () => `https://www.youtube.com/embed/${siteConfig.musicVideoId}?autoplay=1&loop=1&playlist=${siteConfig.musicVideoId}&controls=0&modestbranding=1`,
    [],
  );

  const enterSite = () => {
    setEntered(true);
    setPlaying(true);
  };

  return (
    <main>
      {!entered && (
        <div className="welcome" role="dialog" aria-label="Abertura do convite">
          <div className="welcome-grain" />
          <div className="welcome-card">
            <div className="mini-mark">S <span>&</span> N</div>
            <p>13 de setembro de 2026</p>
            <h1>Samuel <i>&</i> Nicole</h1>
            <button onClick={enterSite}>Entrar e ouvir nossa música <span>→</span></button>
            <small>“Married Life” · Michael Giacchino</small>
          </div>
        </div>
      )}

      {playing && (
        <iframe className="music-frame" src={musicSrc} title="Married Life — Michael Giacchino" allow="autoplay" />
      )}
      {entered && (
        <button className="music-control" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pausar música" : "Tocar música"}>
          <span className={playing ? "sound-bars playing" : "sound-bars"}><i /><i /><i /></span>
          {playing ? "Pausar" : "Ouvir"}
        </button>
      )}

      <header className="header">
        <a href="#inicio" className="header-mark">S&N</a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#historia" onClick={() => setMenuOpen(false)}>O casal</a>
          <a href="#galeria" onClick={() => setMenuOpen(false)}>Momentos</a>
          <a href="#local" onClick={() => setMenuOpen(false)}>Cerimônia</a>
          <a href="#presentes" onClick={() => setMenuOpen(false)}>Presentes</a>
        </nav>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu"><span /><span /></button>
      </header>

      <section className="hero" id="inicio">
        {siteConfig.hero.mode === "video" && siteConfig.hero.video ? (
          <video className="hero-media" autoPlay muted loop playsInline poster={siteConfig.hero.image}><source src={siteConfig.hero.video} /></video>
        ) : (
          <div className="hero-media hero-image" style={{ backgroundImage: `url('${siteConfig.hero.image}')` }} />
        )}
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="monogram"><span>S</span><i>&</i><span>N</span></div>
          <p>Vamos nos casar</p>
          <h1>Samuel <em>&</em> Nicole</h1>
          <div className="hero-date"><span>13</span><i /><span>09</span><i /><span>2026</span></div>
        </div>npm,
        <a href="#historia" className="scroll-hint"><i />Descubra nossa história</a>
        <div className="torn-edge" aria-hidden="true" />
      </section>

      <section className="intro" id="historia">
        <div className="botanical">❧</div>
        <p className="overline">Uma nova página</p>
        <h2>Nosso grande dia<br />está chegando.</h2>
        <p className="intro-copy">Criamos este espaço para compartilhar com vocês os detalhes de um dos momentos mais importantes das nossas vidas. Será uma alegria celebrar esse novo capítulo ao lado de pessoas que fazem parte da nossa história.</p>
        <div className="signature">S <span>&</span> N</div>
      </section>

      <section className="countdown-section">
        <p>Contagem regressiva</p>
        <h2>Até o nosso “sim”</h2>
        <div className="countdown">
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="section-heading"><span>01</span><i>O casal</i><h2>Dois caminhos,<br />uma só história.</h2></div>
        <div className="story-layout">
          <div className="portrait portrait-one" style={{ backgroundImage: `url('${siteConfig.storyPhotos[0]}')` }} role="img" aria-label="Fotografia do casal" />
          <div className="story-copy">
            <p>Entre encontros, descobertas e sonhos compartilhados, construímos uma história que agora ganha um novo começo.</p>
            <p>O dia 13 de setembro ficará guardado como o momento em que reuniremos as pessoas que amamos para celebrar essa escolha.</p>
            <div className="names-small"><span>Samuel</span><i>&</i><span>Nicole</span></div>
          </div>
          <div className="portrait portrait-two" style={{ backgroundImage: `url('${siteConfig.storyPhotos[1]}')` }} role="img" aria-label="Momento do pré-wedding" />
        </div>
      </section>

      <section className="gallery-section" id="galeria">
        <div className="section-heading centered"><span>02</span><i>Nossos momentos</i><h2>Memórias que nos<br />trouxeram até aqui.</h2></div>
        <div className="carousel">
          {gallery.map((item, index) => (
            <div key={item.src} className={index === slide ? "carousel-slide active" : "carousel-slide"} style={{ backgroundImage: `url('${item.src}')` }} role="img" aria-label={item.label} />
          ))}
          <div className="carousel-caption"><span>0{slide + 1}</span><p>{gallery[slide].label}</p></div>
          <button className="carousel-prev" onClick={() => setSlide((slide - 1 + gallery.length) % gallery.length)} aria-label="Foto anterior">←</button>
          <button className="carousel-next" onClick={() => setSlide((slide + 1) % gallery.length)} aria-label="Próxima foto">→</button>
        </div>
        <div className="thumbnail-grid">
          {siteConfig.fixedGalleryPhotos.map((item, index) => (
            <button key={`${item.src}-${index}`} onClick={() => setSlide(index % gallery.length)} aria-label={`Ver ${item.label}`}>
              <span style={{ backgroundImage: `url('${item.src}')` }} />
            </button>
          ))}
        </div>
      </section>

      <section className="venue-section" id="local">
        <div className="venue-image" style={{ backgroundImage: `url('${siteConfig.venueImage}')` }} role="img" aria-label="Local da cerimônia" />
        <div className="venue-card">
          <div className="section-heading"><span>03</span><i>O grande dia</i></div>
          <p>Domingo</p>
          <h2>13 de setembro<br /><em>às 16 horas</em></h2>
          <div className="venue-rule" />
          <h3>Sítio Sonho Meu</h3>
          <address>Rua Maurício de Souza Lima, 1179<br />Açude, Betim — Minas Gerais</address>
          <p className="venue-note">A cerimônia e a recepção acontecerão no mesmo local.</p>
          <a href="https://www.google.com/maps/search/?api=1&query=R.%20Maur%C3%ADcio%20de%20Souza%20Lima%2C%201179%20A%C3%A7ude%20Betim%20MG" target="_blank" rel="noreferrer">Como chegar <span>↗</span></a>
        </div>
      </section>

      <section className="details-section">
        <div><span>Horário</span><strong>16:00</strong><p>Recomendamos chegar com alguns minutos de antecedência.</p></div>
        <div><span>Cerimônia</span><strong>Ao ar livre</strong><p>Um fim de tarde preparado para celebrarmos juntos.</p></div>
        <div><span>Recepção</span><strong>No mesmo local</strong><p>Após a cerimônia, seguiremos a celebração no Sítio Sonho Meu.</p></div>
      </section>

      <section className="gifts-section" id="presentes">
        <div className="gift-line" aria-hidden="true">S & N</div>
        <div className="gift-visual"><div className="gift-box"><span>para o nosso<br />novo capítulo</span></div></div>
        <div className="gift-copy">
          <div className="section-heading"><span>04</span><i>Lista de presentes</i></div>
          <h2>Seu carinho já é<br />o maior presente.</h2>
          <p>Preparamos nossa lista em um espaço separado para facilitar a escolha. Sua presença nesse momento é muito especial para nós, mas, caso queira nos presentear, acesse pelo botão abaixo.</p>
          {siteConfig.giftListUrl ? (
            <a className="gift-button" href={siteConfig.giftListUrl} target="_blank" rel="noreferrer">Acessar lista de presentes <span>↗</span></a>
          ) : (
            <span className="gift-button disabled" aria-disabled="true">Acessar lista de presentes <span>↗</span></span>
          )}
          {!siteConfig.giftListUrl && <small>O botão será ativado assim que o link da lista for inserido.</small>}
        </div>
      </section>

      <footer>
        <div className="footer-mark">S <i>&</i> N</div>
        <h2>Esperamos você<br />para celebrar conosco.</h2>
        <p>13 · 09 · 2026</p>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </main>
  );
}
