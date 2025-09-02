import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getProjects, getProjectBySlug } from '@/lib/projects'
import { notFound } from 'next/navigation'

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-light to-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Link 
                href="/portfolio" 
                className="text-primary hover:underline inline-flex items-center"
              >
                ← Back to Portfolio
              </Link>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                  <span className="text-muted">{project.year}</span>
                </div>
                
                <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
                  {project.title}
                </h1>
                
                <p className="text-xl text-muted mb-8">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-dark mb-2">Role</h3>
                    <p className="text-gray-600">{project.role}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-dark mb-2">Impact</h3>
                    <p className="text-gray-600">{project.impact}</p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="rounded-xl shadow-lg"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: project.content }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">
              More Projects
            </h2>
            <p className="text-lg text-muted">
              Explore other projects in our portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* This would typically show related projects */}
            <div className="card text-center">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Project Image</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-dark mb-2">
                Related Project
              </h3>
              <p className="text-gray-600 text-sm">
                Brief description of related project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark text-white">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Like What You See?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's work together to create something amazing for your brand.
          </p>
          <a href="/contact" className="btn-secondary">
            Start Your Project
          </a>
        </div>
      </section>
    </>
  )
}