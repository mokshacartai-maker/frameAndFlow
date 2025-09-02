# Frame & Flow Portfolio Website

A production-ready portfolio website for the graphic design brand Frame & Flow, built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/frame-flow-portfolio.git
cd frame-flow-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
frame-flow-portfolio/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio pages
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # React components
│   ├── Analytics.tsx      # Google Analytics
│   ├── BlogList.tsx       # Blog post list
│   ├── ContactForm.tsx    # Contact form
│   ├── Footer.tsx         # Site footer
│   ├── Header.tsx         # Site header
│   └── ProjectCard.tsx    # Portfolio project card
├── content/               # Content files
│   ├── blog/              # Blog posts (markdown)
│   └── projects/          # Portfolio projects (markdown)
├── lib/                   # Utility functions
│   ├── blog.ts            # Blog utilities
│   └── projects.ts        # Project utilities
├── tests/                 # Test files
│   └── e2e/               # End-to-end tests
└── __tests__/             # Unit tests
```

## 🎨 Design System

### Colors
- **Primary**: Teal (#0EA5A4)
- **Accent**: Warm Orange (#F97316)
- **Dark**: Slate (#0F172A)
- **Light**: Slate (#F8FAFC)
- **Muted**: Slate (#94A3B8)

### Typography
- **Headings**: Playfair Display (Google Fonts)
- **Body**: Inter (Google Fonts)

### Components
- Responsive, mobile-first design
- Accessible components with proper ARIA labels
- Subtle animations and micro-interactions
- Consistent spacing and layout system

## 📝 Content Management

### Portfolio Projects
Projects are stored as markdown files in `content/projects/` with the following frontmatter:

```yaml
---
title: "Project Title"
description: "Project description"
image: "https://example.com/image.jpg"
category: "Brand Identity"
year: "2023"
role: "Lead Designer"
impact: "Increased conversion by 25%"
---
```

### Blog Posts
Blog posts are stored as markdown files in `content/blog/` with the following frontmatter:

```yaml
---
title: "Post Title"
excerpt: "Post excerpt"
date: "2024-01-15"
readTime: "5 min"
category: "Design"
---
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Formspree Contact Form
NEXT_PUBLIC_FORMSPREE_ENDPOINT=your_formspree_endpoint_here

# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=your_ga_id_here

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=Frame & Flow
```

### Formspree Setup

1. Go to [Formspree](https://formspree.io/)
2. Create a new form
3. Copy the form endpoint URL
4. Add it to your `.env.local` file

### Google Analytics Setup

1. Create a Google Analytics 4 property
2. Get your measurement ID (GA4-XXXXXXXXX)
3. Add it to your `.env.local` file

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### End-to-End Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm test -- --coverage
```

## 🚀 Deployment

### Vercel (Recommended)

1. **One-Click Deploy:**
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/frame-flow-portfolio)

2. **Manual Deploy:**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Environment Variables:**
   Add your environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT`
   - `NEXT_PUBLIC_GA_ID`
   - `NEXT_PUBLIC_SITE_URL`

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📊 Performance

### Lighthouse Scores
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 90+
- **SEO**: 90+

### Optimization Features
- Image optimization with Next.js Image component
- Font optimization with Google Fonts
- Code splitting and lazy loading
- Static generation for better performance
- Responsive images with blur placeholders

## ♿ Accessibility

### WCAG 2.1 AA Compliance
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus management

### Accessibility Features
- Skip to content link
- ARIA labels and roles
- Focus indicators
- Reduced motion support
- High contrast mode support

## 🔍 SEO

### Built-in SEO Features
- Dynamic sitemap generation
- Robots.txt configuration
- Meta tags and Open Graph
- Twitter Card support
- Structured data
- Canonical URLs

### SEO Best Practices
- Semantic HTML
- Proper heading structure
- Image alt text
- Internal linking
- Fast loading times
- Mobile-friendly design

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm test             # Run unit tests
npm run test:e2e     # Run end-to-end tests
npm run test:watch   # Run tests in watch mode
```

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Husky for git hooks
- Jest for unit testing
- Playwright for e2e testing

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or need help, please:
1. Check the [Issues](https://github.com/your-username/frame-flow-portfolio/issues) page
2. Create a new issue if your question isn't answered
3. Contact us at hello@frameflow.com

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vercel](https://vercel.com/) for hosting and deployment
- [Unsplash](https://unsplash.com/) for placeholder images
- [Formspree](https://formspree.io/) for form handling

---

Built with ❤️ by Frame & Flow