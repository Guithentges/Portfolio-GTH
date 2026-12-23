"use client";
import { useState } from "react";
import Image from "next/image";

// O jogo só carrega depois do clique, para não pesar a página nem prender a rolagem.
export default function Cubo() {
  const [jogando, setJogando] = useState(false);

  return (
    <div className="palco palco-cubo">
      {jogando ? (
        <iframe src="/demos/cubo-3d/index.html" title="Cubo Mágico 3D" onLoad={(e) => e.currentTarget.contentWindow.focus()} />
      ) : (
        <>
          <Image src="/projetos/cubo-3d.webp" alt="" width={1600} height={1000} sizes="(max-width: 860px) 100vw, 680px" />
          <button type="button" className="jogar" onClick={() => setJogando(true)}>
            <span className="botao botao-cheio">Jogar aqui mesmo</span>
          </button>
        </>
      )}
    </div>
  );
}
