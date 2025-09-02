import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive design services including brand identity, web design, and print design. Professional creative solutions for your business.',
}

export default function ServicesPage() {
  const services = [
    {
      title: 'Brand Identity',
      description: 'Complete brand development from concept to implementation. We create memorable identities that resonate with your audience.',
      features: [
        'Logo Design',
        'Brand Guidelines',
        'Color Palette Development',
        'Typography Selection',
        'Brand Strategy',
        'Style Guide Creation'
      ],
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Web Design',
      description: 'Modern, responsive websites that engage visitors and drive conversions. Built with user experience and performance in mind.',
      features: [
        'Responsive Design',
        'User Experience (UX)',
        'User Interface (UI)',
        'Prototyping',
        'Design Systems',
        'Mobile Optimization'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Print Design',
      description: 'Professional print materials that make a lasting impression. From business cards to marketing collateral.',
      features: [
        'Business Cards',
        'Brochures & Flyers',
        'Posters & Banners',
        'Packaging Design',
        'Stationery',
        'Marketing Materials'
      ],
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We start by understanding your business, goals, and target audience to create a solid foundation for your project.'
    },
    {
      step: '02',
      title: 'Strategy',
      description: 'Based on our research, we develop a comprehensive strategy that aligns with your objectives and market position.'
    },
    {
      step: '03',
      title: 'Design',
      description: 'Our creative team brings the strategy to life through thoughtful design that captures your brand essence.'
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'We provide all final assets and guidelines, ensuring you have everything needed to implement your new brand.'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-light to-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Comprehensive design solutions tailored to your business needs. 
              From brand identity to web design, we help you stand out in the market.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <h2 className="font-display text-3xl font-bold text-dark mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center">
                        <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="rounded-xl shadow-lg"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">Our Process</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              A proven methodology that ensures every project delivers exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="font-display font-semibold text-xl text-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">Investment</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Transparent pricing for professional design services. Every project is unique, so we provide custom quotes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card text-center">
              <h3 className="font-display font-semibold text-xl text-dark mb-4">Brand Identity</h3>
              <div className="text-3xl font-bold text-primary mb-4">$2,500+</div>
              <p className="text-gray-600 mb-6">Complete brand development package</p>
              <ul className="space-y-2 text-sm text-gray-600 mb-8">
                <li>Logo design (3 concepts)</li>
                <li>Brand guidelines</li>
                <li>Color palette</li>
                <li>Typography selection</li>
                <li>Business card design</li>
              </ul>
              <a href="/contact" className="btn-outline w-full">Get Quote</a>
            </div>

            <div className="card text-center border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">Popular</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-4">Web Design</h3>
              <div className="text-3xl font-bold text-primary mb-4">$5,000+</div>
              <p className="text-gray-600 mb-6">Complete website design package</p>
              <ul className="space-y-2 text-sm text-gray-600 mb-8">
                <li>Responsive design</li>
                <li>User experience design</li>
                <li>Prototyping</li>
                <li>Design system</li>
                <li>Asset delivery</li>
              </ul>
              <a href="/contact" className="btn-primary w-full">Get Quote</a>
            </div>

            <div className="card text-center">
              <h3 className="font-display font-semibold text-xl text-dark mb-4">Print Design</h3>
              <div className="text-3xl font-bold text-primary mb-4">$1,500+</div>
              <p className="text-gray-600 mb-6">Professional print materials</p>
              <ul className="space-y-2 text-sm text-gray-600 mb-8">
                <li>Business cards</li>
                <li>Brochures & flyers</li>
                <li>Posters & banners</li>
                <li>Print-ready files</li>
                <li>Print consultation</li>
              </ul>
              <a href="/contact" className="btn-outline w-full">Get Quote</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark text-white">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together.
          </p>
          <a href="/contact" className="btn-secondary">
            Start Your Project
          </a>
        </div>
      </section>
    </>
  )
}