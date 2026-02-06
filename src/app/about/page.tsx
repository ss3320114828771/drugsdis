// src/app/about/page.tsx
'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar - same style as before */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-4xl font-black tracking-tight bg-linear-to-r from-pink-500 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
            PAIB
          </div>

          <div className="hidden md:flex items-center gap-10 text-lg">
            <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
            <Link href="/about" className="text-cyan-400 font-medium">About</Link>
            <Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
            <Link href="/login" className="px-6 py-2 bg-linear-to-r from-cyan-500 to-blue-600 rounded-full font-medium hover:brightness-110 transition">
              Login
            </Link>
          </div>

          <button className="md:hidden text-3xl">☰</button>
        </div>
      </nav>

      {/* Main content with RGB animation background */}
      <div className="pt-28 pb-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero / Title */}
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight bg-linear-to-r from-pink-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent mb-6">
              About Paib Software House Bhawana
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
              Creating beautiful, intelligent, and future-ready digital experiences with modern web & AI technologies
            </p>
          </div>

          {/* RGB animated section wrapper */}
          <div className="rgb-bg rounded-3xl overflow-hidden shadow-2xl shadow-black/50 mb-16">
            <div className="bg-black/65 backdrop-blur-sm px-8 py-12 md:p-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
                Who We Are
              </h2>

              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <img
                    src="/sir.jpeg"
                    alt="Founder / Lead"
                    className="rounded-2xl shadow-2xl w-full object-cover aspect-4/5 md:aspect-square"
                  />
                </div>

                <div className="space-y-6 text-lg text-zinc-200 leading-relaxed">
                  <p>
                    Paib Software House Bhawana is a passionate technology studio focused on building high-quality, visually stunning, and intelligent digital products.
                  </p>
                  <p>
                    We combine modern frontend development (Next.js, Tailwind, TypeScript) with artificial intelligence capabilities to deliver exceptional user experiences.
                  </p>
                  <p className="font-medium text-cyan-300">
                    Innovation • Clean Code • User First • Future Ready
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Team / Multi Sir Photo */}
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
              Our Vision & Team
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/multi-sir.jpeg"
                alt="Team"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Social Awareness Section - Disadvantages of Drugs */}
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-red-400">
              Social Awareness Initiative
            </h2>
            <p className="text-2xl text-center text-zinc-400 mb-12">
              Say No to Drugs – Understand the Real Cost
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { src: '/d1.jpeg', title: 'Physical Damage', desc: 'Severe harm to heart, liver, lungs and overall health' },
                { src: '/d2.jpeg', title: 'Mental Destruction', desc: 'Anxiety, depression, psychosis, memory loss' },
                { src: '/d3.jpeg', title: 'Social Collapse', desc: 'Broken families, crime, unemployment, isolation' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-zinc-900/70 rounded-2xl overflow-hidden border border-red-900/30 hover:border-red-600/60 transition-all group"
                >
                  <div className="aspect-4/3 relative overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-red-400">{item.title}</h3>
                    <p className="text-zinc-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <img
                src="/sss.jpeg"
                alt="Awareness message"
                className="rounded-3xl max-w-2xl w-full shadow-2xl border border-white/10"
              />
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center">
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-linear-to-r from-cyan-600 to-blue-700 rounded-full text-xl font-bold hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}