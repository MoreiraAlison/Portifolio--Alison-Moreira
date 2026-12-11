
import { Link } from "react-router-dom";
import "./projetos.css";

const projetos = [
  {
    title: "Agende+",
    desc: "Sistema de agendamento de atendimentos escolares. Projeto integrador desenvolvido entre 2025 e 2026.",
    img: "/logoAgende.png",
    to: "/projetos/agende-mais",
    label: "Projeto em destaque",
  },
  {
    title: "Marista News",
    desc: "Jornal fictício criado em uma atividade de Web Design para explorar criatividade e comunicação visual.",
    img: "/maristanews.png",
    to: "/projetos/marista-news",
  },
  {
    title: "Mente Aberta",
    desc: "Aplicativo conceitual desenvolvido em aula de Web Design, com foco no tema saúde mental.",
    img: "/mente%20aberta.png",
    to: "/projetos/mente-aberta",
  },
  {
    title: "Espaço Seguro",
    desc: "Protótipo de uma plataforma escolar voltada à prevenção e ao combate ao bullying, com possibilidade de denúncias anônimas ou identificadas e conteúdos educativos.",
    img: "/espaco-seguro.png",
    url: "https://www.figma.com/proto/JcKnbAGEfePpmnRGPo6Xkw/Untitled?node-id=1-2&starting-point-node-id=1%3A2",
    label: "Protótipo • Educação",
  },
  {
    title: "Passaporte para o Futuro",
    desc: "Protótipo desenvolvido no Ideathon 2026, que propõe conectar estudantes do Ensino Médio a oportunidades de intercâmbio e processos seletivos.",
    img: "/passaporte-para-o-futuro.png",
    url: "https://www.figma.com/proto/TN8oIWTX4Hsqz05IwppcCG/ideathon?node-id=2004-23",
    label: "Ideathon 2026",
  },
];

export default function Projetos() {
  return (
    <>
      <section className="page">
        <div className="eyebrow">Portfólio</div>

        <h1>Projetos</h1>

        <p className="lead">
          Uma seleção de trabalhos acadêmicos e experiências
          de criação. Cada projeto apresenta ideias,
          processos e soluções desenvolvidas ao longo
          da minha trajetória.
        </p>

        <div className="grid projetos-grid">
          {projetos.map((projeto) => (
            <article
              className="project-card"
              key={projeto.title}
            >
              <img
                src={projeto.img}
                alt={`Imagem do projeto ${projeto.title}`}
                loading="lazy"
              />

              <div className="project-card-content">
                {projeto.label && (
                  <div className="eyebrow">
                    {projeto.label}
                  </div>
                )}

                <h3>{projeto.title}</h3>

                <p>{projeto.desc}</p>

                {projeto.to ? (
                  <Link to={projeto.to}>
                    Conhecer projeto →
                  </Link>
                ) : (
                  <a
                    href={projeto.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explorar protótipo →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        © 2026 Alison Moreira • Portfólio
      </footer>
    </>
  );
}
