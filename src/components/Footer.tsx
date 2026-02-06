// src/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/90 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12">
          
          {/* Brand & Description */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-3xl md:text-4xl font-black tracking-tight bg-linear-to-r from-pink-500 via-cyan-400 to-violet-500 bg-clip-text text-transparent mb-4">
              PAIB
            </div>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xs">
              Building stunning digital experiences with modern web technologies and artificial intelligence in Bhawana & beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-400 transition-colors">Login</Link>
              </li>
            </ul>
          </div>

          {/* Social & Connect */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Connect</h3>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>
                <a 
                  href="https://wa.me/923001234567" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a 
                  href="https://youtube.com/@paibsoftwarehouse" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-red-400 transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a 
                  href="https://facebook.com/paibsoftwarehouse" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/paib-software-house" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-zinc-300 transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-semibold text-white mb-6">Get in Touch</h3>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li>Email: <a href="mailto:info@paibsoftwarehouse.com" className="hover:text-cyan-400 transition">info@paibsoftwarehouse.com</a></li>
              <li>Phone/WhatsApp: <a href="https://wa.me/923001234567" className="hover:text-cyan-400 transition">+92 300 1234567</a></li>
              <li>Location: Bhawana, Faisalabad • Lahore Office</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/50 text-center md:text-left md:flex md:justify-between md:items-center text-sm text-zinc-500">
          <p>
            © {currentYear} Paib Software House Bhawana. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="hover:text-zinc-300 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-300 transition">Terms of Service</Link>
            <Link href="/suggestions" className="hover:text-zinc-300 transition">Suggestions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}