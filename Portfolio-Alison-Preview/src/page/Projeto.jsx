
import { Link } from "react-router-dom";

const projetos = {
  agende: {
    title: "Agende+",
    sub: "Projeto Integrador • 2025—2026",
    intro:
      "Uma plataforma de agendamento de atendimentos para aproximar alunos, responsáveis e profissionais da comunidade escolar, facilitando a organização dos encontros.",
    image: "/logoAgende.png",
    year25: "2025 — Protótipo",
    desc25:
      "A primeira etapa foi a concepção da ideia e a criação de um protótipo navegável. Essa versão ajudou a visualizar o fluxo de agendamento e a estrutura inicial da solução.",
    prototype:
      "https://www.figma.com/proto/lg13rcqMFqv6Bk9r8rha9v/Untitled",
    year26: "2026 — Sistema desenvolvido",
    desc26:
      "O projeto evoluiu para uma aplicação web, com acesso por diferentes perfis, gerenciamento de agendamentos e organização da disponibilidade dos profissionais.",
    site: "https://projeto-integrador-zeta-eight.vercel.app/",
    video: "https://youtu.be/vQbkfaT_pLU?is=eCBhqxlQkwdUPjiR",
  },

  news: {
    title: "Marista News",
    sub: "Atividade de Web Design",
    intro:
      "Jornal fictício criado em uma atividade de Web Design para explorar composição visual, hierarquia de informação e comunicação.",
    link:
      "https://www.figma.com/proto/8uxEdOxvwwS49IEXm6COAf/Untitled?node-id=8-32",
    desc:
      "O projeto permitiu experimentar a apresentação de notícias em uma interface visual, trabalhando criatividade e organização de conteúdo.",
  },

  mente: {
    title: "Mente Aberta",
    sub: "Atividade de Web Design",
    intro:
      "Projeto conceitual de aplicativo voltado ao tema saúde mental, desenvolvido como exercício de criação e prototipação.",
    link:
      "https://www.figma.com/proto/hkEwAkbOsSOxl4gfMqqyWK/Untitled",
    desc:
      "A proposta foi pensar em uma experiência digital acolhedora e organizar informações em uma interface simples.",
  },
};

export default function Projeto({ tipo }) {
  const projeto = projetos[tipo] || projetos.agende;

  return (
    <>
      <section className="page projeto-detalhe">
        <Link to="/projetos" className="voltar-projetos">
          ← Voltar aos projetos
        </Link>

        <div className="eyebrow" style={{ marginTop: 35 }}>
          {projeto.sub}
        </div>

        <h1>{projeto.title}</h1>

        {tipo === "agende" && (
          <div className="projeto-capa">
            <img
              src={projeto.image}
              alt="Logo do projeto Agende+"
            />
          </div>
        )}

        <p className="lead">{projeto.intro}</p>

        {tipo === "agende" ? (
          <>
            <div className="split">
              <div className="panel">
                <div className="eyebrow">{projeto.year25}</div>

                <h2>A ideia inicial</h2>

                <p className="muted">{projeto.desc25}</p>

                <a
                  className="btn outline"
                  href={projeto.prototype}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver protótipo de 2025 ↗
                </a>
              </div>

              <div className="panel">
                <div className="eyebrow">{projeto.year26}</div>

                <h2>Da ideia à aplicação</h2>

                <p className="muted">{projeto.desc26}</p>

                <div className="actions">
                  <a
                    className="btn"
                    href={projeto.site}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acessar sistema ↗
                  </a>

                  <a
                    className="btn outline"
                    href={projeto.video}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Assistir apresentação ▶
                  </a>
                </div>

                <p className="muted" style={{ fontSize: ".85rem" }}>
                  O acesso ao sistema pode exigir login. O vídeo apresenta
                  o funcionamento da versão atual.
                </p>
              </div>
            </div>

            <div className="panel" style={{ marginTop: 24 }}>
              <div className="eyebrow">Evolução do projeto</div>

              <h2>Do protótipo à solução</h2>

              <p className="muted">
                Entre 2025 e 2026, o Agende+ passou de uma representação
                inicial da ideia para um sistema web. Nesse processo,
                foram trabalhados planejamento, programação, design de
                interface, integração com banco de dados e organização
                dos diferentes perfis de usuários.
              </p>

              <p className="muted">
                A experiência também reforçou a importância do trabalho
                em equipe, dos testes e das melhorias a partir das
                sugestões recebidas.
              </p>
            </div>
          </>
        ) : (
          <div className="panel" style={{ marginTop: 28 }}>
            <h2>Sobre o projeto</h2>

            <p className="muted">{projeto.desc}</p>

            <a
              className="btn"
              href={projeto.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver protótipo ↗
            </a>
          </div>
        )}
      </section>

      <footer>© 2026 Alison Moreira • Portfólio</footer>
    </>
  );
}
