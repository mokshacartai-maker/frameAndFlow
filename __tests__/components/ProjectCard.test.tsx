import { render, screen } from '@testing-library/react'
import ProjectCard from '@/components/ProjectCard'

const mockProject = {
  slug: 'test-project',
  title: 'Test Project',
  description: 'This is a test project description that explains what the project is about.',
  image: 'https://example.com/test-image.jpg',
  category: 'Web Design',
  year: '2023',
}

describe('ProjectCard', () => {
  it('renders project information correctly', () => {
    render(<ProjectCard project={mockProject} />)
    
    expect(screen.getByText('Test Project')).toBeInTheDocument()
    expect(screen.getByText('This is a test project description that explains what the project is about.')).toBeInTheDocument()
    expect(screen.getByText('Web Design')).toBeInTheDocument()
    expect(screen.getByText('2023')).toBeInTheDocument()
  })

  it('renders project image with correct alt text', () => {
    render(<ProjectCard project={mockProject} />)
    
    const image = screen.getByAltText('Test Project')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/test-image.jpg')
  })

  it('has correct link to project page', () => {
    render(<ProjectCard project={mockProject} />)
    
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/portfolio/test-project')
  })

  it('displays category badge with correct styling', () => {
    render(<ProjectCard project={mockProject} />)
    
    const categoryBadge = screen.getByText('Web Design')
    expect(categoryBadge).toHaveClass('bg-primary/10', 'text-primary')
  })
})