
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from "./components/Menu";
import Principal from "./page/Principal";
import SobreMim from "./page/SobreMim";
import Projetos from "./page/Projetos";
import Contato from "./page/Contato";
import Projeto from "./page/Projeto";

export default function App() {
  return (
    <BrowserRouter>
      <Menu />

      <main
        className="app-main"
        style={{ viewTransitionName: "page-content" }}
      >
        <Routes>
          <Route path="/" element={<Principal />} />

          <Route path="/sobre" element={<SobreMim />} />

          <Route path="/projetos" element={<Projetos />} />

          <Route
            path="/projetos/agende-mais"
            element={<Projeto tipo="agende" />}
          />

          <Route
            path="/projetos/marista-news"
            element={<Projeto tipo="news" />}
          />

          <Route
            path="/projetos/mente-aberta"
            element={<Projeto tipo="mente" />}
          />

          <Route path="/contato" element={<Contato />} />

          <Route path="*" element={<Principal />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
