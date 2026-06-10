import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Coleccion from "./pages/Coleccion";
import Categorias from "./pages/Categorias";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coleccion" element={<Coleccion />} />
        <Route path="/categorias" element={<Categorias />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
