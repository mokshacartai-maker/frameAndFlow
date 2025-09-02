import Link from 'next/link'
import { format } from 'date-fns'

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
}

interface BlogListProps {
  posts: BlogPost[]
}

const BlogList = ({ posts }: BlogListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <article key={post.slug} className="card group">
          <Link href={`/blog/${post.slug}`} className="block">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted">
                <span className="bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium">
                  {post.category}
                </span>
                <span>{format(new Date(post.date), 'MMM d, yyyy')}</span>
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
  )
}

export default BlogList