import { Metadata } from 'next'
import Link from 'next/link'
import { getBlogPosts, getBlogPostBySlug } from '@/lib/blog'
import { notFound } from 'next/navigation'
import { format } from 'date-fns'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPostBySlug(params.slug)

  if (!post) {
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
                href="/blog" 
                className="text-primary hover:underline inline-flex items-center"
              >
                ← Back to Blog
              </Link>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                  {post.category}
                </span>
                <span className="text-muted">
                  {format(new Date(post.date), 'MMMM d, yyyy')}
                </span>
                <span className="text-muted">•</span>
                <span className="text-muted">{post.readTime} read</span>
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
                {post.title}
              </h1>
              
              <p className="text-xl text-muted max-w-3xl mx-auto">
                {post.excerpt}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">
              More Articles
            </h2>
            <p className="text-lg text-muted">
              Continue exploring our design insights and industry trends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* This would typically show related posts */}
            <div className="card text-center">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Article Image</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-dark mb-2">
                Related Article
              </h3>
              <p className="text-gray-600 text-sm">
                Brief description of related article.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">
              Enjoyed This Article?
            </h2>
            <p className="text-lg text-muted mb-8">
              Subscribe to our newsletter for more design insights and industry trends.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="btn-primary whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}