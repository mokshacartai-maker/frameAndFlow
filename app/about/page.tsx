import Image from 'next/image'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Frame & Flow - a creative design studio passionate about bringing clarity to creativity through thoughtful design solutions.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-light to-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-dark mb-6">
              About Frame & Flow
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              We are a creative design studio passionate about bringing clarity to creativity. 
              Our mission is to help brands tell their stories through thoughtful, impactful design.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-dark mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2020, Frame & Flow emerged from a simple belief: great design should 
                  be both beautiful and purposeful. We started as a small team of passionate designers 
                  who wanted to bridge the gap between creativity and clarity.
                </p>
                <p>
                  Today, we work with businesses of all sizes, from startups to established companies, 
                  helping them communicate their unique value through compelling visual narratives. 
                  Our approach combines strategic thinking with creative execution to deliver 
                  solutions that not only look great but drive real results.
                </p>
                <p>
                  We believe that every brand has a story worth telling, and our job is to help 
                  you tell it in the most compelling way possible.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Our team working on design projects"
                width={600}
                height={400}
                className="rounded-xl shadow-lg"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">Our Values</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              The principles that guide everything we do and every project we take on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Creativity</h3>
              <p className="text-gray-600">
                We push boundaries and explore new possibilities to create unique, memorable designs.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Clarity</h3>
              <p className="text-gray-600">
                Every design decision serves a purpose. We ensure your message is clear and impactful.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-2">Collaboration</h3>
              <p className="text-gray-600">
                We work closely with our clients as partners, ensuring every project reflects their vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-dark mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              The creative minds behind Frame & Flow, bringing diverse skills and perspectives to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-display font-bold text-primary">AS</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-1">Alex Smith</h3>
              <p className="text-accent font-medium mb-2">Creative Director</p>
              <p className="text-gray-600 text-sm">
                With over 10 years in design, Alex leads our creative vision and ensures every project exceeds expectations.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-24 h-24 bg-accent/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-display font-bold text-accent">MJ</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-1">Maria Johnson</h3>
              <p className="text-accent font-medium mb-2">Senior Designer</p>
              <p className="text-gray-600 text-sm">
                Maria specializes in brand identity and brings a keen eye for detail to every design challenge.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-display font-bold text-primary">DC</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-dark mb-1">David Chen</h3>
              <p className="text-accent font-medium mb-2">Web Designer</p>
              <p className="text-gray-600 text-sm">
                David combines technical expertise with creative flair to build beautiful, functional websites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark text-white">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to bring your vision to life? We'd love to hear about your project and how we can help.
          </p>
          <a href="/contact" className="btn-secondary">
            Get In Touch
          </a>
        </div>
      </section>
    </>
  )
}