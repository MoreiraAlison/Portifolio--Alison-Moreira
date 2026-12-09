
import { Link } from "react-router-dom";
export default function Principal(){return <><section className="page hero">
  <div className="eyebrow">Portfólio • Desenvolvimento e design</div>
  <h1>Olá, eu sou<br/><span style={{color:"#ff8585"}}>Alison Moreira.</span></h1>
  <p className="lead">Estudante de Ensino Médio Técnico em Informática para Internet, interessado em transformar ideias em experiências digitais funcionais e bem construídas.</p>
  <div className="actions"><Link className="btn" to="/projetos">Explorar projetos ↗</Link><Link className="btn outline" to="/sobre">Conhecer minha trajetória</Link></div>
  <div className="split"><div className="panel"><div className="eyebrow">Foco</div><h2>Programação + criatividade</h2><p className="muted">Desenvolvimento web, interfaces e soluções pensadas para pessoas.</p></div><div className="panel"><div className="eyebrow">Projeto em destaque</div><h2>Agende+</h2><p className="muted">Um sistema de agendamento escolar que evoluiu de protótipo para uma aplicação publicada.</p><Link to="/projetos/agende-mais" style={{color:"#ff9999",fontWeight:700}}>Ver evolução →</Link></div></div>
</section><footer>© 2026 Alison Moreira • Portfólio</footer></>}
