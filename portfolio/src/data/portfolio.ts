export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/PedroHS-2008' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pedro-h-5931b1313/' },
  { label: 'E-mail', href: 'mailto:pedrohemrike123@gmail.com' },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  category: string;
  link: string;
  visual: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'Monitoramento de Visitas Técnicas',
    description: 'Sistema full-stack para assistência técnica: visitas, orçamentos, peças, impostos e dados operacionais em um único fluxo.',
    tech: ['Python', 'Flask', 'Firebase', 'Firestore'],
    category: 'Full-stack · Operação',
    link: 'https://github.com/PedroHS-2008',
    visual: 'system',
  },
  {
    title: 'App Mobile de Estudos',
    description: 'Aplicativo com funcionamento local, SQLite, backup e atualizações distribuídas pela Cloudflare Pages.',
    tech: ['JavaScript', 'Vite', 'Capacitor', 'SQLite'],
    category: 'Mobile · Produto pessoal',
    link: 'https://github.com/PedroHS-2008',
    visual: 'mobile',
  },
  {
    title: 'Chatbot para SAC com N8N',
    description: 'Automação de atendimento com IA e pipelines orquestrados. O projeto que abriu minha transição para Engenharia de Software.',
    tech: ['Python', 'GCP', 'N8N', 'LLMs'],
    category: 'IA · Automação',
    link: 'https://github.com/PedroHS-2008',
    visual: 'automation',
  },
];

export const otherProjects = [
  { title: 'APIs REST com Spring Boot', category: 'Backend', tech: 'Java · PostgreSQL · Docker · JWT' },
  { title: 'Dashboards de Analytics', category: 'Frontend', tech: 'React · TypeScript · Chart.js' },
  { title: 'Integrações e Automações', category: 'Automação', tech: 'N8N · Python · Node.js · Webhooks' },
];

export const skillGroups = [
  { title: 'Backend', description: 'APIs, regras de negócio e serviços escaláveis.', skills: ['Java', 'Spring Boot', 'Python', 'Node.js', 'Flask', 'REST APIs'] },
  { title: 'Frontend & Mobile', description: 'Interfaces funcionais para web e aplicativos.', skills: ['TypeScript', 'React', 'Angular', 'Tailwind', 'Vite', 'Capacitor'] },
  { title: 'Dados', description: 'Modelagem e persistência relacional ou NoSQL.', skills: ['PostgreSQL', 'MySQL', 'Firestore', 'Firebase', 'SQLite', 'Supabase'] },
  { title: 'Cloud & DevOps', description: 'Da integração ao deploy e à observabilidade.', skills: ['Docker', 'GCP', 'Cloudflare', 'Git', 'CI/CD', 'Linux / WSL'] },
  { title: 'IA aplicada', description: 'Sistemas inteligentes conectados a processos reais.', skills: ['RAG', 'MCP', 'LLMs', 'N8N', 'Vector DBs', 'LangChain'] },
];

export const experiences = [
  {
    role: 'Estagiário em Engenharia de Software',
    company: 'Empresa atual',
    period: '2025 — Presente',
    location: 'São Paulo, Brasil',
    description: ['APIs REST com Java/Spring Boot e Node.js.', 'Autenticação, pipelines de CI/CD e deploy em cloud.', 'Chatbots, automações e integrações com Python, N8N e LLMs.'],
    tech: 'Java · Spring Boot · Python · Docker · GCP · PostgreSQL',
  },
  {
    role: 'Assistente Administrativo',
    company: 'Empresa anterior',
    period: '2025',
    location: 'Brasil',
    description: ['Automação de relatórios com Python.', 'Projeto de chatbot para SAC aprovado, resultado na migração para o estágio em Engenharia de Software.'],
    tech: 'Python · GCP · Firebase · N8N',
  },
  {
    role: 'Trabalhos informais & estudos',
    company: 'Freelance / autodidata',
    period: '2018 — 2024',
    location: 'Brasil',
    description: ['Design, atendimento e pequenos projetos web.', 'Estudo intensivo de Java, JavaScript, Python, Angular e Spring Boot.'],
    tech: 'JavaScript · Python · Java · Photoshop',
  },
  {
    role: 'Assistente Administrativo de Compras',
    company: 'Primeira experiência formal',
    period: '2019 — 2020',
    location: 'Brasil',
    description: ['Gestão de pedidos, fornecedores e estoque.', 'Primeiro contato com processos corporativos e ERP aos 15 anos.'],
    tech: 'ERP · Excel · Processos administrativos',
  },
];