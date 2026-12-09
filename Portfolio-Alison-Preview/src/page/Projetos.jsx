
import { Link } from "react-router-dom";
const projects=[
{title:"Agende+",desc:"Sistema de agendamento de atendimentos escolares. Projeto integrador desenvolvido entre 2025 e 2026.",img:"/agendamento.png",to:"/projetos/agende-mais",label:"Projeto em destaque"},
{title:"Marista News",desc:"Jornal fictício criado em uma atividade de Web Design para explorar criatividade e comunicação visual.",img:"/maristanews.png",to:"/projetos/marista-news"},
{title:"Mente Aberta",desc:"Aplicativo conceitual desenvolvido em aula de Web Design, com foco no tema saúde mental.",img:"/mente%20aberta.png",to:"/projetos/mente-aberta"}];
export default function Projetos(){return <><section className="page"><div className="eyebrow">Portfólio</div><h1>Projetos</h1><p className="lead">Uma seleção de trabalhos acadêmicos e experiências de criação. Cada projeto tem sua própria página com contexto e materiais.</p><div className="grid" style={{marginTop:36}}>{projects.map(p=><article className="project-card" key={p.title}><img src={p.img} alt={"Imagem do projeto "+p.title}/><div className="project-card-content">{p.label&&<div className="eyebrow">{p.label}</div>}<h3>{p.title}</h3><p>{p.desc}</p><Link to={p.to}>Conhecer projeto →</Link></div></article>)}</div></section><footer>© 2026 Alison Moreira</footer></>}
