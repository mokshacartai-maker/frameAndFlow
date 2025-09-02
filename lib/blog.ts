import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const blogDirectory = path.join(process.cwd(), 'content/blog')

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  content: string
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const fileNames = fs.readdirSync(blogDirectory)
    const allPostsData = fileNames
      .filter((name) => name.endsWith('.md'))
      .map((name) => {
        const slug = name.replace(/\.md$/, '')
        const fullPath = path.join(blogDirectory, name)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || '',
          excerpt: data.excerpt || '',
          date: data.date || '',
          readTime: data.readTime || '5 min',
          category: data.category || '',
          content,
        }
      })

    return allPostsData.sort((a, b) => (a.date > b.date ? -1 : 1))
  } catch (error) {
    console.error('Error reading blog posts:', error)
    return []
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || '',
      excerpt: data.excerpt || '',
      date: data.date || '',
      readTime: data.readTime || '5 min',
      category: data.category || '',
      content,
    }
  } catch (error) {
    console.error('Error reading blog post:', error)
    return null
  }
}