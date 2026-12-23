import Header from "./components/header.js";
import Welcome from "./components/welcome.js";
import Projects from "./components/projects.js";
import Habilidades from "./components/habilidades.js";
import Contato from "./components/contato.js";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Welcome />
        <Projects />
        <Habilidades />
        <Contato />
      </main>
    </>
  );
}
