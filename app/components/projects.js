import Image from "next/image";
import Cubo from "./cubo.js";

const TELA = "(max-width: 860px) 100vw, 680px";

function Repo({ href, children = "Ver código no GitHub" }) {
  return <a className="link" href={href} target="_blank" rel="noopener">{children}</a>;
}

const outros = [
  {
    nome: "Aura",
    href: "https://github.com/Guithentges/Aura",
    texto: "Brechó online com cadastro, catálogo por categoria, carrinho e histórico de pedidos. Feito em equipe.",
    tecnologias: "Django",
  },
  {
    nome: "DGK Restaurante",
    href: "https://github.com/Guithentges/Restaurante-DGK-Mobile",
    texto: "Aplicativo de cardápio digital com gestão de pratos, equipe e unidades. Feito em equipe.",
    tecnologias: "React Native, Back4App",
  },
  {
    nome: "Jogo da Forca",
    href: "/jogo_forca",
    texto: "Trinta palavras de tecnologia para adivinhar com teclado ou mouse. Dá para jogar agora.",
    tecnologias: "React, Next.js",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="projetos">
      <div className="largura">
        <h2 className="titulo-secao">Projetos</h2>

        <article className="projeto">
          <div className="projeto-texto">
            <h3>Crabjeu: francês que funciona sem internet</h3>
            <p>
              Um jogo para crianças e jovens da comunidade Caranguejo Tabaiares, no Recife, onde a
              conexão falha. As respostas ficam salvas no aparelho e sobem sozinhas quando a
              internet volta. São 48 fases e 1.240 perguntas.
            </p>
            <p className="papel">
              Projeto em equipe. Trabalhei na interface, no painel que mostra ao educador onde a
              turma mais erra e no deploy.
            </p>
            <p className="tecnologias">React Native, FastAPI, PostgreSQL, SQLite, Docker</p>
            <div className="projeto-links"><Repo href="https://github.com/hnrq404/crabjeu" /></div>
          </div>
          <div className="palco palco-celulares">
            <div className="celular">
              <Image src="/projetos/crabjeu-trilha.webp" alt="Trilha de fases do Crabjeu, com caranguejos e a fase Saudações liberada" width={640} height={1385} sizes="240px" />
            </div>
            <div className="celular">
              <Image src="/projetos/crabjeu-pergunta.webp" alt="Pergunta do Crabjeu: como se diz bom dia em francês, com quatro opções" width={640} height={1385} sizes="240px" />
            </div>
          </div>
        </article>

        <article className="projeto projeto-invertido">
          <div className="projeto-texto">
            <h3>SalesHub: a lanchonete inteira em um sistema</h3>
            <p>
              Do custo do ingrediente ao pedido entregue. O caixa monta a venda, a cozinha recebe a
              fila e o dono acompanha receita, gastos e lucro.
            </p>
            <p className="papel">
              Projeto open source em equipe. Cuidei do menu de navegação, da página de ajuda e dos
              ajustes para o deploy.
            </p>
            <p className="tecnologias">React, TypeScript, Tailwind CSS, Supabase, PostgreSQL</p>
            <div className="projeto-links"><Repo href="https://github.com/Guithentges/Projeto-agil-e-Eficaz" /></div>
          </div>
          <div className="palco palco-janela palco-telas">
            <div className="janela">
              <Image src="/projetos/saleshub-painel.webp" alt="Painel do SalesHub com receita, gastos, lucro e produtos mais vendidos, em dados de demonstração" width={1600} height={1000} sizes={TELA} />
            </div>
            <div className="sobreposta">
              <Image src="/projetos/saleshub-pdv.webp" alt="Tela de caixa do SalesHub com três itens no pedido" width={1600} height={1000} sizes="340px" />
            </div>
          </div>
        </article>

        <article className="projeto">
          <div className="projeto-texto">
            <h3>Barbearia Nacuca: do Google ao horário marcado</h3>
            <p>
              Site para uma barbearia de Casa Caiada, em Olinda. Preços, horário e endereço aparecem
              logo de cara, e o botão de agendar abre a conversa no WhatsApp com a mensagem pronta.
            </p>
            <p className="tecnologias">HTML, CSS, JavaScript</p>
            <div className="projeto-links"><Repo href="https://github.com/Guithentges/barbeariaNacuca" /></div>
          </div>
          <div className="palco palco-janela palco-telas">
            <div className="janela">
              <Image src="/projetos/nacuca.webp" alt="Página inicial da Barbearia Nacuca com a chamada Corte na régua, barba no capricho" width={1600} height={1000} sizes={TELA} />
            </div>
            <div className="celular">
              <Image src="/projetos/nacuca-celular.webp" alt="O mesmo site aberto no celular" width={585} height={1266} sizes="180px" />
            </div>
          </div>
        </article>

        <article className="projeto projeto-invertido">
          <div className="projeto-texto">
            <h3>Cubo Mágico 3D: tente resolver</h3>
            <p>
              Um cubo com 27 peças que giram de verdade. Embaralhe, vire as faces pelo teclado ou
              pelos botões e o jogo conta seus movimentos até a vitória.
            </p>
            <p className="papel">Feito em dupla com Daniel Suassuna.</p>
            <p className="tecnologias">JavaScript, Three.js</p>
            <div className="projeto-links">
              <Repo href="/demos/cubo-3d/index.html">Abrir em tela cheia</Repo>
              <Repo href="https://github.com/Guithentges/cubo_3d" />
            </div>
          </div>
          <Cubo />
        </article>

        <div className="dados">
          <article className="dado">
            <div className="grafico barras">
              <div>
                <div className="barra-rotulo"><span>Sem Combiner</span><strong>62,5 MB</strong></div>
                <div className="barra" />
              </div>
              <div>
                <div className="barra-rotulo"><span>Com Combiner</span><strong>0,12 MB</strong></div>
                <div className="barra" style={{ width: "max(0.2%, 3px)" }} />
              </div>
            </div>
            <h3>99,8% menos tráfego no Hadoop</h3>
            <p>
              Um cluster em Docker analisa 2 milhões de linhas de log. Somar os acessos antes de
              enviá-los pela rede cortou o volume transferido sem mudar o resultado. Trabalho em grupo.
            </p>
            <p className="tecnologias">Python, Hadoop, HDFS, YARN, Docker</p>
            <div className="projeto-links"><Repo href="https://github.com/Guithentges/projeto_hadoop" /></div>
          </article>

          <article className="dado">
            <div className="grafico pontos" role="img" aria-label="500 passageiros representados por pontos, com 50 em corrida ao mesmo tempo">
              <span className="legenda"><b>50 em corrida</b> de 500 passageiros</span>
              {Array.from({ length: 500 }, (_, i) => (
                <i key={i} className={i % 10 === (Math.floor(i / 10) * 7 + Math.floor(i / 50) * 3) % 10 ? "ativo" : undefined} />
              ))}
            </div>
            <h3>500 passageiros, 50 motoristas, nenhum conflito</h3>
            <p>
              Simulação de um app de corridas em que todos pedem carro ao mesmo tempo. O controle de
              concorrência garante que nenhum motorista atenda duas pessoas de uma vez. Trabalho em equipe.
            </p>
            <p className="tecnologias">Python, threads</p>
            <div className="projeto-links"><Repo href="https://github.com/Pedro-Vic3005/Projeto_PPD" /></div>
          </article>
        </div>

        <div className="outros">
          <h3>Mais projetos</h3>
          <ul>
            {outros.map((p) => (
              <li key={p.nome}>
                <a href={p.href} target="_blank" rel="noopener">
                  <strong>{p.nome}</strong>
                  <span>{p.texto}</span>
                  <span className="tecnologias">{p.tecnologias}</span>
                </a>
              </li>
            ))}
          </ul>
          <p><Repo href="https://github.com/Guithentges?tab=repositories">Ver todos os repositórios</Repo></p>
        </div>
      </div>
    </section>
  );
}
