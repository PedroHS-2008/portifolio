export function Skills() {
  const categories = [
    {
      title: 'Frontend',
      icon: '🎨',
      color: 'text-pink-500',
      bg: 'bg-pink-500/10',
      skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'React', level: 85 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Angular', level: 75 },
        { name: 'Vite', level: 85 },
        { name: 'Capacitor', level: 80 },
      ]
    },
    {
      title: 'Backend',
      icon: '⚙️',
      color: 'text-green-500',
      bg: 'bg-green-500/10',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Spring Boot', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Python', level: 85 },
        { name: 'Flask', level: 80 },
        { name: 'REST APIs', level: 88 },
        { name: 'GraphQL', level: 70 },
      ]
    },
    {
      title: 'Banco de Dados',
      icon: '🗄️',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 85 },
        { name: 'Firebase/Firestore', level: 85 },
        { name: 'Supabase', level: 80 },
        { name: 'SQLite', level: 85 },
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: '☁️',
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
      skills: [
        { name: 'Docker', level: 80 },
        { name: 'GCP', level: 75 },
        { name: 'Cloudflare Pages', level: 85 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'CI/CD', level: 75 },
        { name: 'Linux/WSL', level: 80 },
        { name: 'N8N', level: 80 },
      ]
    },
    {
      title: 'IA & Ferramentas',
      icon: '🤖',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      skills: [
        { name: 'RAG', level: 75 },
        { name: 'MCP', level: 70 },
        { name: 'LLMs', level: 75 },
        { name: 'LangChain', level: 65 },
        { name: 'Vector DBs', level: 70 },
        { name: 'IntelliJ/VSCode', level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Habilidades Técnicas</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Tecnologias e ferramentas que domino no dia a dia. Sempre aprendendo e expandindo o stack.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => (
            <div key={catIndex} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow group">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${category.bg}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-700 dark:text-gray-200 font-medium">{skill.name}</span>
                      <span className={`font-semibold ${category.color}`}>{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${category.color.replace('text', 'bg')}`}
                        style={{ width: '0%' }}
                        data-width={`${skill.level}%`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">Outras competências</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Clean Code', 'SOLID', 'Design Patterns', 'TDD', 'Microserviços',
              'Autenticação/JWT', 'OAuth2', 'WebSockets', 'Message Queues',
              'Observabilidade', 'Testes Unitários', 'Code Review',
              'Agile/Scrum', 'Git Flow', 'Documentação Técnica'
            ].map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-full border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}