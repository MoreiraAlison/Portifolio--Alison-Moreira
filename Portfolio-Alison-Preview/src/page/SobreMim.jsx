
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

        <section className="experiencias">
          <h2>Experiências e vivências</h2>

          <article className="experiencia-card">
            <div className="experiencia-topo">
              <div>
                <span className="experiencia-area">
                  Tecnologia • Criatividade • Colaboração
                </span>

                <h3>Programar</h3>
              </div>

              <span className="experiencia-ano">
                2024 — 2026
              </span>
            </div>

            <p className="muted">
              Selecionado pelo Marista Escola Social Cascavel
              para representar o colégio, junto a outros
              estudantes, nas edições de 2024, 2025 e 2026
              do Programar, uma hackathon promovida pela Rede
              Marista Brasil, realizada em Curitiba.
            </p>

            <p className="muted">
              O encontro reúne jovens estudantes maristas da
              região para debater desafios e desenvolver
              soluções para problemas propostos durante o
              evento. Participei das três edições atuando
              como designer, contribuindo com a parte visual
              e criativa das soluções desenvolvidas em equipe.
            </p>

            <img
              src="/programar.png"
              alt="Medalhas e credenciais das três edições do Programar"
              className="experiencia-imagem programar-imagem"
            />
          </article>

          <article className="experiencia-card">
            <div className="experiencia-topo">
              <div>
                <span className="experiencia-area">
                  Sustentabilidade • Educação • Clima
                </span>

                <h3>Observatório Marista do Clima</h3>
              </div>

              <span className="experiencia-ano">
                2025
              </span>
            </div>

            <p className="muted">
              Em 2025, fui selecionado, junto a uma colega,
              para representar o Marista Escola Social
              Cascavel no Observatório Marista do Clima,
              uma iniciativa de discussão e ação sobre
              questões climáticas.
            </p>

            <p className="muted">
              Ao longo do ano, desenvolvemos projetos e
              ações na escola, com a colaboração de
              professores e estudantes de diferentes turmas.
              Ao final desse percurso, viajamos para Belém,
              onde participamos de um encontro com alunos
              maristas de diversas partes do Brasil e
              intercambistas do Chile.
            </p>

            <p className="muted">
              Durante uma semana, participamos de momentos
              de diálogo e troca de experiências sobre ações
              climáticas, atividades relacionadas aos valores
              maristas e visitas culturais, incluindo a sede
              da COP30 e um passeio de barco pela região
              amazônica.
            </p>

            <img
              src="/observatorio.png"
              alt="Bolsa, credencial e materiais do Observatório Marista do Clima"
              className="experiencia-imagem observatorio-imagem"
            />
          </article>
        </section>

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
