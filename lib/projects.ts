import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const projectsDirectory = path.join(process.cwd(), 'content/projects')

export interface Project {
  slug: string
  title: string
  description: string
  image: string
  category: string
  year: string
  role: string
  impact: string
  content: string
}

export async function getProjects(): Promise<Project[]> {
  try {
    const fileNames = fs.readdirSync(projectsDirectory)
    const allProjectsData = fileNames
      .filter((name) => name.endsWith('.md'))
      .map((name) => {
        const slug = name.replace(/\.md$/, '')
        const fullPath = path.join(projectsDirectory, name)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || '',
          description: data.description || '',
          image: data.image || '',
          category: data.category || '',
          year: data.year || '',
          role: data.role || '',
          impact: data.impact || '',
          content,
        }
      })

    return allProjectsData.sort((a, b) => (a.year > b.year ? -1 : 1))
  } catch (error) {
    console.error('Error reading projects:', error)
    return []
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      image: data.image || '',
      category: data.category || '',
      year: data.year || '',
      role: data.role || '',
      impact: data.impact || '',
      content,
    }
  } catch (error) {
    console.error('Error reading project:', error)
    return null
  }
}