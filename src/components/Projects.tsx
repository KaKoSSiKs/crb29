import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text">
            Реализованные проекты
          </h2>
          <a href="#" className="hidden md:inline-flex items-center text-accent font-medium hover:underline">
            Все проекты
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project) => (
            <article key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm aspect-[4/3] mb-6 bg-gray-200">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium">
                  Project Image
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-accent">{project.year}</span>
              </div>
              
              <h3 className="text-xl font-bold text-text mb-3 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              
              <p className="text-textSecondary text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </article>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#" className="inline-flex items-center text-accent font-medium hover:underline">
            Все проекты
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
