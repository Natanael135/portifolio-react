import { useEffect, useRef, useState } from "react";
import { pessoa, trabalhos, experiencias, formacao, idiomas, cursos, stack } from "./data.js";
import {
  IconClose,
  IconDownload,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMenu,
  IconPin,
  IconWhatsapp,
} from "./icons.jsx";

const secoes = [
  { id: "experiencia", nome: "Experiência" },
  { id: "trabalhos", nome: "Trabalhos" },
  { id: "stack", nome: "Stack" },
  { id: "contato", nome: "Contato" },
];

const externo = { target: "_blank", rel: "noopener noreferrer" };

function Tags({ itens }) {
  return (
    <ul className="tags" aria-label="Tecnologias">
      {itens.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!aberto) return;
    const tecla = (e) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botaoRef.current?.focus();
    };
    const clique = (e) => {
      if (!menuRef.current?.contains(e.target) && !botaoRef.current?.contains(e.target)) setAberto(false);
    };
    window.addEventListener("keydown", tecla);
    document.addEventListener("click", clique);
    return () => {
      window.removeEventListener("keydown", tecla);
      document.removeEventListener("click", clique);
    };
  }, [aberto]);

  return (
    <header className="cabecalho">
      <div className="container cabecalho__linha">
        <a href="#inicio" className="marca" aria-label="Natanael Melo, início">
          <span className="marca__sigla" aria-hidden="true">NM</span>
          <span>{pessoa.nome}</span>
        </a>

        <button
          ref={botaoRef}
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <IconClose /> : <IconMenu />}
        </button>

        <nav id="menu" ref={menuRef} className={`menu ${aberto ? "menu--aberto" : ""}`} aria-label="Seções">
          {secoes.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setAberto(false)}>
              {s.nome}
            </a>
          ))}
          <a className="botao botao--pequeno" href={pessoa.curriculo} download>
            Currículo
          </a>
        </nav>
      </div>
    </header>
  );
}

function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio__grade">
        <div className="inicio__texto">
          <p className="selo">
            <span className="selo__ponto" aria-hidden="true" />
            {pessoa.disponibilidade}
          </p>
          <h1>
            Olá, sou {pessoa.nome.split(" ")[0]}.
            <span className="inicio__cargo">{pessoa.cargo}</span>
          </h1>
          <p className="inicio__resumo">{pessoa.resumo}</p>
          <p className="inicio__local">
            <IconPin /> {pessoa.local}
          </p>
          <div className="acoes">
            <a className="botao" href="#contato">
              Fale comigo
            </a>
            <a className="botao botao--contorno" href={pessoa.curriculo} download>
              <IconDownload /> Baixar currículo
            </a>
            <a className="icone-link" href={pessoa.github} aria-label="GitHub" {...externo}>
              <IconGithub />
            </a>
            <a className="icone-link" href={pessoa.linkedin} aria-label="LinkedIn" {...externo}>
              <IconLinkedin />
            </a>
          </div>
        </div>
        <div className="inicio__foto">
          <img src={pessoa.foto} alt={`Foto de ${pessoa.nome}`} width="760" height="760" fetchPriority="high" />
        </div>
      </div>

    </section>
  );
}

function Experiencia() {
  return (
    <section id="experiencia" className="secao secao--alternada">
      <div className="container experiencia">
        <div>
          <p className="secao__rotulo">Trajetória</p>
          <h2>Experiência</h2>
          <ol className="linha-do-tempo">
            {experiencias.map((e) => (
              <li key={e.cargo + e.periodo}>
                <p className="periodo">{e.periodo}</p>
                <h3>{e.cargo}</h3>
                <p className="linha-do-tempo__empresa">{e.empresa}</p>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="secao__rotulo">Estudos</p>
          <h2>Formação</h2>
          <ul className="formacao">
            {formacao.map((f) => (
              <li key={f.curso} className="cartao">
                <h3>{f.curso}</h3>
                <p>{f.instituicao}</p>
                <p className="periodo">{f.periodo}</p>
              </li>
            ))}
          </ul>
          <h3 className="subtitulo">Idiomas</h3>
          <p className="suave">{idiomas}</p>
          <h3 className="subtitulo">Cursos e certificações</h3>
          <ul className="lista">
            {cursos.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Trabalhos() {
  return (
    <section id="trabalhos" className="secao secao--compacta">
      <div className="container">
        <h2 className="titulo-pequeno">Últimos trabalhos</h2>
        <ul className="trabalhos">
          {trabalhos.map((t) => (
            <li key={t.nome} className="cartao trabalho">
              <img
                className="trabalho__imagem"
                src={t.imagem}
                alt={`Página inicial do site ${t.nome}`}
                width="1200"
                height="675"
                loading="lazy"
              />
              <p className="periodo">{t.tipo}</p>
              <h3>{t.nome}</h3>
              <p>{t.descricao}</p>
              <a className="link" href={t.link} {...externo}>
                Ver site<span className="sr-only"> do {t.nome}</span> ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="secao">
      <div className="container">
        <p className="secao__rotulo">O que eu uso</p>
        <h2>Stack</h2>
        <ul className="stack">
          {stack.map((g) => (
            <li key={g.grupo} className="cartao">
              <h3>{g.grupo}</h3>
              <Tags itens={g.itens} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="secao contato">
      <div className="container contato__caixa">
        <h2>Vamos conversar?</h2>
        <p>
          Estou aberto a vagas de desenvolvedor júnior remotas e a projetos freelance: sites, sistemas web, apps e
          integrações com IA.
        </p>
        <div className="acoes acoes--centro">
          <a className="botao" href={`mailto:${pessoa.email}`}>
            <IconMail /> {pessoa.email}
          </a>
          <a className="botao botao--contorno" href={pessoa.whatsapp} {...externo}>
            <IconWhatsapp /> WhatsApp
          </a>
          <a className="botao botao--contorno" href={pessoa.linkedin} {...externo}>
            <IconLinkedin /> LinkedIn
          </a>
          <a className="botao botao--contorno" href={pessoa.github} {...externo}>
            <IconGithub /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Inicio />
        <Experiencia />
        <Trabalhos />
        <Stack />
        <Contato />
      </main>
      <footer className="rodape">
        <div className="container">
          © {new Date().getFullYear()} {pessoa.nome}
        </div>
      </footer>
    </>
  );
}
