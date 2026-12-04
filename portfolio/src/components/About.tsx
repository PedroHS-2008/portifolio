export function About() {
  const timeline = [
    {
      year: '2018',
      title: 'Primeiros passos na tecnologia',
      description: 'Comecei a trabalhar informalmente aos 14 anos, desenvolvendo interesse por tecnologia e resolução de problemas.',
      icon: '💡'
    },
    {
      year: '2019',
      title: 'Primeira experiência formal',
      description: 'Aos 15 anos, consegui minha primeira vaga como Assistente Administrativo de Compras, aprendendo processos corporativos.',
      icon: '🏢'
    },
    {
      year: '2020-2024',
      title: 'Desenvolvimento contínuo',
      description: 'Trabalhos informais com Photoshop, telemarketing e aprimoramento constante em programação (Java, Python, JavaScript).',
      icon: '📚'
    },
    {
      year: '2025',
      title: 'Transição para Engenharia de Software',
      description: 'Apresentei projeto de chatbot para SAC usando Python, GCP, Firebase e N8N. Consegui estágio no setor de Engenharia de Software.',
      icon: '🚀'
    },
    {
      year: '2026',
      title: 'Início da Graduação',
      description: 'Iniciei Ciência da Computação na USTJ (previsão de conclusão jun/jul 2030). Foco em backend, arquitetura e IA.',
      icon: '🎓'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Sobre mim</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Minha jornada na tecnologia começou cedo e não parou mais. Da administração à engenharia de software, cada passo me trouxe até aqui.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quem sou</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Sou Pedro Henrique, tenho 18 anos e sou estudante de Ciência da Computação na USTJ (início em janeiro de 2026, previsão de conclusão em junho/julho de 2030).
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Minha trajetória profissional começou aos 14 anos com trabalhos informais. Aos 15, consegui minha primeira vaga formal como Assistente Administrativo de Compras. Passei por experiências em Photoshop, telemarketing e outras áreas administrativas.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Em 2025, no meu último emprego como assistente administrativo, apresentei um projeto de chatbot para o SAC desenvolvido em Python com GCP, Firebase e orquestração de pipelines com N8N. Isso me abriu as portas para um estágio no setor de Engenharia de Software, onde atuo hoje.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">O que me move</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Arquitetura de software limpa e escalável',
                  'Backend robusto com Java/Spring Boot',
                  'IA aplicada: RAG, MCP, LLMs',
                  'Automação e pipelines de dados',
                  'Bancos de dados relacionais e NoSQL',
                  'Cloud native: GCP, Cloudflare, Docker'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    <span className="text-gray-600 dark:text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" aria-hidden="true"></div>
            <div className="space-y-8 pl-16">
              {timeline.map((item, index) => (
                <div key={index} className="relative group">
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 border-blue-500 z-10 transition-all group-hover:scale-125"></div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{item.year}</p>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}