
import "./Contato.css";

export default function Contato() {
  return (
    <>
      <section className="page contato">
        <div className="eyebrow">Vamos conversar</div>

        <h1>
          Entre em
          <br />
          <span style={{ color: "#ff8585" }}>contato.</span>
        </h1>

        <p className="lead">
          Para conversar sobre projetos, ideias ou oportunidades,
          entre em contato pelos canais abaixo.
        </p>

        <div className="panel contato-card">
          <h2>Alison Moreira</h2>

          <p className="muted">
            E-mail
            <br />
            <a href="mailto:alisonmoreira070@gmail.com">
              alisonmoreira070@gmail.com
            </a>
          </p>

          <p className="muted">
            Telefone
            <br />
            <a href="tel:+5545999424877">
              (45) 99942-4877
            </a>
          </p>
        </div>
      </section>

      <footer>© 2026 Alison Moreira • Portfólio</footer>
    </>
  );
}
