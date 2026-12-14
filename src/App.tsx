import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Videos from "./Videos";
import About from "./About";
import Contact from "./Contact";
import Credits from "./Credits";
import Stats from "./Stats";
import NotFound from "./NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/contatos" element={<Contact />} />
      <Route path="/creditos" element={<Credits />} />
      <Route path="/estatisticas" element={<Stats />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
