
import "./SobreMim.css";

export default function SobreMim() {
  const conhecimentos = [
    "Design digital",
    "Identidade visual",
    "Comunicação",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Figma",
  ];

  return (
    <>
      <section className="page sobre-mim">
        <div className="eyebrow">Sobre mim</div>

        <h1>
          Criatividade,
          <br />
          design e evolução.
        </h1>

        <p className="lead">
          Concluí o Ensino Médio Técnico em Informática para
          Internet no Marista Escola Social Cascavel. Durante
          essa trajetória, tive a oportunidade de explorar
          diferentes áreas, desenvolver projetos e descobrir
          meu interesse cada vez maior pelo design e pela
          comunicação visual.
        </p>

        <div className="split">
          <div className="panel">
            <h2>O que me interessa</h2>

            <p className="muted">
              Gosto de explorar a criatividade, desenvolver
              identidades visuais, pensar na apresentação de
              ideias e unir design e tecnologia para criar
              projetos com propósito.
            </p>
          </div>

          <div className="panel">
            <h2>Meus próximos passos</h2>

            <p className="muted">
              Pretendo cursar Publicidade e Propaganda para
              aprofundar meus conhecimentos em design,
              comunicação e criação, ampliando minhas
              possibilidades profissionais.
            </p>
          </div>
        </div>

        <div className="habilidades">
          <h2>Conhecimentos e habilidades</h2>

          <div className="habilidades-lista">
            {conhecimentos.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer>
        © 2026 Alison Moreira • Portfólio
      </footer>
    </>
  );
}
