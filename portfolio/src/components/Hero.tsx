export function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Disponível para estágio · Desenvolvedor Backend
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Olá, sou <span className="text-blue-600 dark:text-blue-400">Pedro Henrique</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Estudante de Ciência da Computação na USTJ • Apaixonado por Java, Spring Boot, Python e arquitetura de software • Construindo soluções escaláveis com foco em backend
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <button onClick={scrollToContact} className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl">Vamos conversar</button>
              <button onClick={scrollToProjects} className="w-full sm:w-auto px-8 py-3 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-lg transition-colors">Ver projetos</button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <StatItem label="18 anos" />
              <StatItem label="CC na USTJ (2026-2030)" />
              <StatItem label="Estágio em Eng. Software" />
            </div>
          </div>
          <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <CodeWindow />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
      <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
      <span className="text-sm">{label}</span>
    </div>
  );
}

function CodeWindow() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl animate-pulse" aria-hidden="true"></div>
      <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 text-center text-sm text-gray-500 dark:text-gray-400 font-mono">terminal.ts</div>
        </div>
        <pre className="text-sm text-gray-200 dark:text-gray-100 font-mono leading-relaxed overflow-x-auto"><code>{`const developer = {
  name: "Pedro Henrique",
  age: 18,
  role: "Backend Developer Intern",
  stack: ["Java", "Spring Boot", "Python", "JS/TS"],
  databases: ["PostgreSQL", "MySQL", "Firebase", "SQLite"],
  cloud: ["GCP", "Cloudflare", "Docker"],
  interests: ["RAG", "MCP", "LLMs", "Microservices"],
  currentlyLearning: "System Design & Architecture"
};

console.log("Open to opportunities! 🚀");`}</code></pre>
      </div>
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500/10 rounded-full blur-3xl" aria-hidden="true"></div>
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-500/10 rounded-full blur-3xl" aria-hidden="true"></div>
    </div>
  );
}