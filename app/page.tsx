import Image from 'next/image'
import Link from 'next/link'
import { getProjects } from '@/lib/projects'
import { getBlogPosts } from '@/lib/blog'

export default async function HomePage() {
  const projects = await getProjects()
  const blogPosts = await getBlogPosts()

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-light to-white pt-20">
        <div className="container-custom section-padding text-center">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-dark mb-6 animate-fade-in">
            Frame & Flow
          </h1>
          <p className="text-xl md:text-2xl text-muted mb-8 max-w-3xl mx-auto animate-slide-up">
            Where creativity meets clarity. Professional graphic design services that bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/portfolio" className="btn-primary">
              View Our Work
            </Link>
            <Link href="/contact" className="btn-outline">
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Discover our latest projects and see how we bring brands to life through thoughtful design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.slice(0, 3).map((project) => (
              <div key={project.slug} className="card group">
                <Link href={`/portfolio/${project.slug}`} className="block">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium">View Project</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                        {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-dark group-hover:text-primary transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio" className="btn-outline">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              From brand identity to web design, we provide comprehensive creative solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Brand Identity</h3>
              <p className="text-gray-600">Complete brand development from logo design to brand guidelines.</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Web Design</h3>
              <p className="text-gray-600">Modern, responsive websites that engage and convert visitors.</p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Print Design</h3>
              <p className="text-gray-600">Business cards, brochures, and marketing materials that make an impact.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark mb-4">
              Latest Insights
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Stay updated with design trends, tips, and industry insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="card group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    
                    <h3 className="font-display font-semibold text-lg text-dark group-hover:text-primary transition-colors duration-200">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span>{post.readTime} read</span>
                      <span className="text-primary group-hover:underline">Read more →</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog" className="btn-outline">
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark text-white">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Ready to Bring Your Vision to Life?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's work together to create something amazing. Get in touch to discuss your project.
          </p>
          <Link href="/contact" className="btn-secondary">
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  )
}