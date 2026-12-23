import Image from "next/image";
import Icon from "./simbolo.js";
import { linkWhatsapp, mensagemPadrao } from "../contato.js";

export default function Welcome() {
  return (
    <section id="inicio" className="largura abertura">
      <div className="abertura-texto">
        <h1>
          Oi, eu sou <span>Guilherme Hentges</span> e tiro ideias do papel com código.
        </h1>
        <p>
          Sou desenvolvedor full-stack em Recife e estudo Ciência da Computação na Unicap. Já ajudei
          a criar um app que ensina francês sem internet, um sistema de vendas para lanchonetes e o
          site de uma barbearia em Olinda.
        </p>
        <p>Tem um projeto, uma vaga ou só uma ideia? Me conta.</p>
        <div className="acoes">
          <a className="botao botao-cheio" href={linkWhatsapp(mensagemPadrao)} target="_blank" rel="noopener">
            <Icon name="whatsapp" /> Chamar no WhatsApp
          </a>
          <a className="botao botao-vazado" href="#projetos">Ver projetos</a>
        </div>
        <div className="redes">
          <a href="https://github.com/Guithentges" target="_blank" rel="noopener"><Icon name="github" /> GitHub</a>
          <a href="https://www.linkedin.com/in/guilherme-hentges-1513a9264/" target="_blank" rel="noopener"><Icon name="linkedin" /> LinkedIn</a>
          <a href="https://www.instagram.com/guihentges/" target="_blank" rel="noopener"><Icon name="instagram" /> Instagram</a>
          <a className="link" href="/Curriculo_GTH.pdf" download>Baixar currículo</a>
        </div>
      </div>
      <div className="retrato">
        <Image src="/Gui.png" alt="Guilherme Hentges sorrindo, de terno e gravata" width={433} height={577} priority />
      </div>
    </section>
  );
}
