import Image from 'next/image'
import Link from 'next/link'

interface ProjectCardProps {
  project: {
    slug: string
    title: string
    description: string
    image: string
    category: string
    year: string
  }
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="card group cursor-pointer">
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
    </article>
  )
}

export default ProjectCard