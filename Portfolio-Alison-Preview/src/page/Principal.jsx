
import { Link } from "react-router-dom";
import "./principal.css";

export default function Principal() {
  return (
    <>
      <section className="page hero">
        <div className="eyebrow">
          ✦ Portfólio • Design • Tecnologia • Criatividade
        </div>

        <div className="hero-main">
          <div className="hero-intro">
            <h1>
              Olá, eu sou
              <br />
              <span style={{ color: "#ff8585" }}>
                Alison Moreira.
              </span>
            </h1>

            <p className="lead">
              Tenho interesse em design, comunicação e tecnologia.
              Gosto de transformar ideias em projetos criativos,
              explorando a união entre identidade visual, organização
              e experiências digitais.
            </p>

            <div className="actions">
              <Link className="btn" to="/projetos">
                Explorar projetos ↗
              </Link>

              <Link className="btn outline" to="/sobre">
                Conhecer minha trajetória
              </Link>
            </div>
          </div>

          <div className="hero-photo-area">
            <span className="decor decor-one">✦</span>
            <span className="decor decor-two">✧</span>

            <div className="hero-photo">
              <img
                src="/alison.png"
                alt="Foto de perfil de Alison Moreira"
              />
            </div>

            <span className="photo-caption">
              DESIGN & CRIATIVIDADE
            </span>
          </div>
        </div>

        <div className="hero-interests">
          <span>✳ Criatividade</span>
          <span>◇ Identidade visual</span>
          <span>⌘ Tecnologia</span>
        </div>

        <div className="split">
          <div className="panel">
            <div className="panel-icon">✳</div>
            <div className="eyebrow">Interesses</div>

            <h2>Design e comunicação</h2>

            <p className="muted">
              Criatividade, identidade visual, design digital
              e formas de transmitir ideias por meio de
              experiências visuais.
            </p>
          </div>

          <div className="panel">
            <div className="panel-icon">✧</div>
            <div className="eyebrow">Projeto em destaque</div>

            <h2>Agende+</h2>

            <p className="muted">
              Um projeto que evoluiu de um protótipo escolar
              para uma aplicação web, reunindo planejamento,
              design e desenvolvimento.
            </p>

            <Link
              to="/projetos/agende-mais"
              className="project-link"
            >
              Conhecer o projeto →
            </Link>
          </div>
        </div>
      </section>

      <footer>
        © 2026 Alison Moreira • Portfólio
      </footer>
    </>
  );
}
