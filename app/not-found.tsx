import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-light to-white">
      <div className="container-custom section-padding text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display text-6xl md:text-8xl font-bold text-primary mb-4">
            404
          </h1>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-dark mb-6">
            Page Not Found
          </h2>
          <p className="text-lg text-muted mb-8">
            Sorry, we couldn't find the page you're looking for. 
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              Go Home
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}