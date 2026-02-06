// src/app/services/page.tsx
'use client';

import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      title: 'Artificial Intelligence Solutions',
      description:
        'Custom AI models, machine learning pipelines, computer vision, NLP, generative AI, and intelligent automation systems tailored for your business needs.',
      icon: '🤖',
      color: 'from-purple-600 to-cyan-600',
      features: ['Chatbots & Virtual Assistants', 'Predictive Analytics', 'Image & Video Recognition', 'AI-Powered Recommendations'],
    },
    {
      title: 'Modern Web Development',
      description:
        'High-performance, SEO-optimized, responsive websites and web applications built with Next.js, Tailwind CSS, TypeScript, and the latest frontend technologies.',
      icon: '🌐',
      color: 'from-blue-600 to-cyan-500',
      features: ['Next.js & React Applications', 'Static / SSR / ISR Sites', 'Progressive Web Apps (PWA)', 'Landing Pages & Portfolios'],
    },
    {
      title: 'Mobile App Development',
      description:
        'Cross-platform mobile applications using React Native or Flutter — beautiful UIs, smooth performance, and native-like experience on iOS and Android.',
      icon: '📱',
      color: 'from-green-600 to-emerald-500',
      features: ['React Native Apps', 'Cross-Platform Development', 'App Store & Play Store Deployment', 'Push Notifications & Offline Support'],
    },
    {
      title: 'UI/UX Design & Branding',
      description:
        'User-centered interface design, interactive prototypes, motion graphics, brand identity, and complete visual systems that stand out.',
      icon: '🎨',
      color: 'from-pink-600 to-rose-500',
      features: ['Figma & Adobe XD Prototypes', 'Design Systems', 'Motion & Micro-Interactions', 'Brand Guidelines & Logo Design'],
    },
    {
      title: 'Custom Software Development',
      description:
        'Bespoke backend systems, APIs, admin dashboards, CRM/ERP solutions, and scalable cloud architectures built for long-term success.',
      icon: '⚙️',
      color: 'from-indigo-600 to-violet-600',
      features: ['Node.js / Python Backends', 'Database Design (SQL/NoSQL)', 'Cloud Deployment (Vercel/AWS)', 'API Integration & Automation'],
    },
    {
      title: 'Maintenance & Optimization',
      description:
        'Performance audits, speed optimization, security hardening, regular updates, bug fixing, and ongoing support for existing projects.',
      icon: '🛠️',
      color: 'from-amber-600 to-yellow-600',
      features: ['SEO & Core Web Vitals', 'Security Monitoring', 'Monthly Maintenance Plans', 'Performance & Accessibility Fixes'],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-4xl font-black tracking-tight bg-linear-to-r from-pink-500 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
            PAIB
          </div>

          <div className="hidden md:flex items-center gap-10 text-lg">
            <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
            <Link href="/services" className="text-cyan-400 font-medium">Services</Link>
            <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
            <Link href="/login" className="px-6 py-2 bg-linear-to-r from-cyan-500 to-blue-600 rounded-full font-medium hover:brightness-110 transition">
              Login
            </Link>
          </div>

          <button className="md:hidden text-3xl">☰</button>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-28 pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 md:mb-20">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight bg-linear-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-4xl mx-auto">
              We transform ideas into powerful digital products using modern technologies, creative design, and intelligent systems.
            </p>
          </div>

          {/* RGB animated highlight banner */}
          <div className="rgb-bg rounded-3xl overflow-hidden shadow-2xl shadow-black/50 mb-16 md:mb-20">
            <div className="bg-black/65 backdrop-blur-sm px-8 py-12 md:px-16 md:py-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                From Vision to Victory
              </h2>
              <p className="text-lg md:text-xl text-zinc-200 max-w-3xl mx-auto">
                We deliver end-to-end solutions — strategy, design, development, AI integration, launch, and long-term growth.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative bg-zinc-900/70 rounded-2xl overflow-hidden border border-zinc-800 hover:border-zinc-500/60 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40`}
              >
                <div className={`h-2 bg-linear-to-r ${service.color} opacity-90 group-hover:opacity-100 transition-opacity`} />

                <div className="p-8 md:p-10">
                  <div className="text-5xl mb-6 opacity-90 group-hover:opacity-100 transition-opacity">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-zinc-300 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-zinc-200">
                        <span className="text-cyan-400">›</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-cyan-400 font-medium hover:text-cyan-300 transition group-hover:translate-x-1"
                  >
                    Get Started →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="mt-20 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-zinc-300 mb-10 max-w-3xl mx-auto">
              Let's discuss your project and turn your vision into reality with cutting-edge technology.
            </p>

            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-linear-to-r from-cyan-600 to-blue-700 rounded-full text-xl font-bold hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Start Your Project →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}