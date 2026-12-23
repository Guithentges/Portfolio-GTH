import Icon from "./simbolo.js";
import { linkWhatsapp, mensagemPadrao } from "../contato.js";

const assuntos = [
  {
    titulo: "Quero um site ou sistema",
    texto: "Conte o que você precisa resolver.",
    mensagem: "Oi, Guilherme! Vi seu portfólio e quero fazer um site ou sistema. A ideia é: ",
  },
  {
    titulo: "Tenho uma vaga",
    texto: "Estágio, emprego ou freela.",
    mensagem: "Oi, Guilherme! Vi seu portfólio e tenho uma oportunidade para você: ",
  },
  {
    titulo: "Só quero conversar",
    texto: "Dúvida, parceria ou troca de ideia.",
    mensagem: mensagemPadrao,
  },
];

export default function Contato() {
  return (
    <>
      <section id="contato" className="largura contato">
        <h2 className="titulo-secao">Vamos conversar pelo WhatsApp?</h2>
        <p>Escolha o assunto e a conversa já abre com a mensagem começada. É só completar e enviar.</p>
        <div className="assuntos">
          {assuntos.map((a) => (
            <a key={a.titulo} href={linkWhatsapp(a.mensagem)} target="_blank" rel="noopener">
              <strong><Icon name="whatsapp" size={24} /> {a.titulo}</strong>
              <span>{a.texto}</span>
            </a>
          ))}
        </div>
      </section>
      <footer className="rodape">
        <div className="largura">Guilherme Hentges, Recife, Pernambuco</div>
      </footer>
      <a className="zap-fixo" href={linkWhatsapp(mensagemPadrao)} target="_blank" rel="noopener" aria-label="Chamar no WhatsApp">
        <Icon name="whatsapp" size={30} />
      </a>
    </>
  );
}
