import { Metadata } from 'next'
import { getProjects } from '@/lib/projects'
import ProjectCard from '@/components/ProjectCard'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore our portfolio of creative design projects. From brand identity to web design, see how we bring visions to life.',
}

export default async function PortfolioPage() {
  const projects = await getProjects()

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-light to-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Discover our latest projects and see how we bring brands to life through 
              thoughtful design and strategic thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-light">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl font-bold text-dark mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
            Let's work together to create something amazing. Get in touch to discuss your project.
          </p>
          <a href="/contact" className="btn-primary">
            Start a Project
          </a>
        </div>
      </section>
    </>
  )
}