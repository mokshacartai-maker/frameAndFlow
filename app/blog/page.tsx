import { Metadata } from 'next'
import { getBlogPosts } from '@/lib/blog'
import BlogList from '@/components/BlogList'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Design insights, industry trends, and creative inspiration from the Frame & Flow team.',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-light to-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
              Design Insights
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Stay updated with design trends, industry insights, and creative inspiration 
              from the Frame & Flow team.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {posts.length > 0 ? (
            <BlogList posts={posts} />
          ) : (
            <div className="text-center py-16">
              <h2 className="font-display text-2xl font-bold text-dark mb-4">
                Coming Soon
              </h2>
              <p className="text-gray-600">
                We're working on some great content. Check back soon for design insights and industry trends.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-muted mb-8">
              Subscribe to our newsletter for the latest design insights and industry trends.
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
            
            <p className="text-sm text-gray-500 mt-4">
              No spam, unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}