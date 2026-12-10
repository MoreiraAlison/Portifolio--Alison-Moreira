
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Menu.css";

export default function Menu() {
  const navigate = useNavigate();
  const location = useLocation();

  function navegarComTransicao(destino) {
    if (location.pathname === destino) return;

    if (document.startViewTransition) {
      document.startViewTransition(() => {
        navigate(destino);
      });
    } else {
      navigate(destino);
    }
  }

  return (
    <header className="site-header">
      <nav
        className="menu"
        aria-label="Navegação principal"
      >
        <a
          href="/"
          className={`brand ${location.pathname === "/" ? "active" : ""}`}
          aria-label="Alison Moreira - Início"
          onClick={(event) => {
            event.preventDefault();
            navegarComTransicao("/");
          }}
        >
          ALISON MOREIRA<span>.</span>
        </a>

        <div className="menu-links">
          <a
            href="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              navegarComTransicao("/");
            }}
          >
            Início
          </a>

          <a
            href="/sobre"
            className={location.pathname === "/sobre" ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              navegarComTransicao("/sobre");
            }}
          >
            Sobre mim
          </a>

          <a
            href="/projetos"
            className={location.pathname.startsWith("/projetos") ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              navegarComTransicao("/projetos");
            }}
          >
            Projetos
          </a>

          <a
            href="/contato"
            className={location.pathname === "/contato" ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              navegarComTransicao("/contato");
            }}
          >
            Contato
          </a>
        </div>
      </nav>
    </header>
  );
}
