import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Menu from "./pages/Menu.jsx";
import Advice from "./pages/Advice.jsx";
import About from "./pages/About";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/advice" element={<Advice />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}
