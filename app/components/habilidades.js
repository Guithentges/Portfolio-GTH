const grupos = [
  { titulo: "O que as pessoas veem", itens: ["React e Next.js", "React Native com Expo", "TypeScript e JavaScript", "HTML, CSS e Tailwind"] },
  { titulo: "O que faz funcionar", itens: ["Python com FastAPI e Django", "Node.js", "APIs REST", "Login e autenticação"] },
  { titulo: "Dados e entrega", itens: ["SQL e PostgreSQL", "Supabase", "Docker", "Git e GitHub"] },
];

export default function Habilidades() {
  return (
    <section id="habilidades" className="habilidades">
      <div className="largura">
        <h2 className="titulo-secao">Habilidades</h2>
        <div className="habilidades-colunas">
          {grupos.map((g) => (
            <div key={g.titulo}>
              <h3>{g.titulo}</h3>
              <ul>{g.itens.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="formacao">
          Curso Ciência da Computação na Universidade Católica de Pernambuco e tenho certificado de
          desenvolvedor full-stack pela Rocketseat. Falo inglês avançado e espanhol intermediário.
        </p>
      </div>
    </section>
  );
}
