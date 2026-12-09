
import { NavLink } from "react-router-dom";
import "./Menu.css";
export default function Menu() {
  return <header className="site-header"><nav className="menu">
    <NavLink className="brand" to="/">AM<span>.</span></NavLink>
    <div className="menu-links">
      <NavLink to="/">Início</NavLink><NavLink to="/sobre">Sobre mim</NavLink>
      <NavLink to="/projetos">Projetos</NavLink><NavLink to="/contato">Contato</NavLink>
    </div>
  </nav></header>;
}
