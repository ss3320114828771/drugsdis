import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4">
      <div className="max-w-7xl mx-auto glass-card px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black bg-linear-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          PAIB SOFTWARE
        </Link>
        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/" className="hover:text-blue-400">Home</Link>
          <Link href="/about" className="hover:text-blue-400">About</Link>
          <Link href="/services" className="hover:text-blue-400">Services</Link>
          <Link href="/drugs" className="hover:text-red-500">Awareness</Link>
          <Link href="/contact" className="hover:text-blue-400">Contact</Link>
        </div>
        <button className="bg-linear-to-r from-blue-600 to-cyan-500 px-5 py-2 rounded-lg font-bold">Login</button>
      </div>
    </nav>
  );
}