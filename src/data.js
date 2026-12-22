// Todo o conteúdo do site fica aqui: para atualizar o portfólio, edite só este arquivo.

export const pessoa = {
  nome: "Natanael Melo",
  cargo: "Desenvolvedor Full Stack Júnior",
  resumo:
    "Trabalho com TypeScript, React, Next.js, Node.js e React Native no desenvolvimento de sites, sistemas web, apps mobile e integrações com IA, do banco de dados à publicação.",
  disponibilidade: "Disponível para vagas júnior remotas e projetos freelance",
  local: "Sobral, CE · trabalho remoto",
  foto: "/images/natanael.jpg",
  curriculo: "/NatanaelMelo-CV.pdf",
  email: "natanaelmelo.dev@gmail.com",
  whatsapp: "https://wa.me/5588996559305",
  linkedin: "https://www.linkedin.com/in/natanaelsmelo/",
  github: "https://github.com/Natanael135",
};

export const trabalhos = [
  {
    nome: "Cash.AI",
    tipo: "App, site e API · Freelance · 2025",
    descricao: "App de finanças pessoais com IA, disponível na App Store e na Google Play.",
    link: "https://usecashai.com/",
    imagem: "/images/cashai.jpg",
  },
  {
    nome: "iFestify",
    tipo: "Landing page · Freelance · 2024",
    descricao: "Landing page responsiva de uma plataforma de listas de presentes.",
    link: "https://ifestify.com.br/",
    imagem: "/images/ifestify.jpg",
  },
];

export const experiencias = [
  {
    cargo: "Desenvolvedor Full Stack (freelancer)",
    empresa: "Cash.AI · Cashai Tecnologia e Inovação",
    periodo: "Ago/2025 – atual",
    texto: "Desenvolvi sozinho o app de finanças pessoais com IA: app em React Native/Expo, site e painel em Next.js e API em Node.js/Express com Prisma e PostgreSQL, com integrações com OpenAI e WhatsApp Business API. Publicado na App Store e na Google Play.",
  },
  {
    cargo: "Desenvolvedor Front-end Júnior → Full Stack Júnior",
    empresa: "Forja · remoto",
    periodo: "Mar/2025 – Jun/2025",
    texto: "Sites dinâmicos e responsivos com React, Next.js e Styled Components, integrando APIs e otimizando a performance. Promovido a full stack júnior após 3 meses.",
  },
  {
    cargo: "Desenvolvedor Front-end (voluntário)",
    empresa: "ONG Recomeçando",
    periodo: "Jan/2025 – atual",
    texto: "Site responsivo da ONG em React e Styled Components, com foco em navegação simples no celular.",
  },
  {
    cargo: "Desenvolvedor Front-end (freelancer)",
    empresa: "iFestify",
    periodo: "Nov/2024 – Dez/2024",
    texto: "Landing page responsiva em React, com SEO.",
  },
];

export const formacao = [
  { curso: "Bacharelado em Engenharia de Computação", instituicao: "Universidade Federal do Ceará (UFC)", periodo: "2021 – 2026 · em andamento" },
  { curso: "Graduação em Sistemas de Informação", instituicao: "UNINTER (EAD)", periodo: "2025 – 2028 · em andamento" },
];

export const idiomas = "Português (nativo) · Inglês básico (leitura técnica)";

export const cursos = [
  "Desenvolvimento Full Stack · Capacita Brasil (UECE / Instituto Atlântico)",
  "Desenvolvimento Full Stack · Geração Tech (Digital College / ADECE)",
  "Inglês Básico com Ênfase em TI · Capacita Brasil / UECE",
  "DIO Campus Expert · DIO",
];

export const stack = [
  { grupo: "Front-end", itens: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Styled Components", "HTML e CSS"] },
  { grupo: "Back-end", itens: ["Node.js", "Express", "NestJS", "APIs REST", "Autenticação JWT e OTP"] },
  { grupo: "Mobile", itens: ["React Native", "Expo (EAS)", "Publicação na App Store e Google Play", "Compras in-app"] },
  { grupo: "Banco de dados", itens: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose"] },
  { grupo: "IA e integrações", itens: ["APIs de IA (OpenAI)", "IA no desenvolvimento: ChatGPT, Claude, Gemini e outros", "WhatsApp Business API", "Gateways de pagamento"] },
  { grupo: "Ferramentas", itens: ["Git e GitHub", "Vitest", "Vercel", "Netlify", "Figma"] },
];
