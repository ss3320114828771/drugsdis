import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <Navbar />
      
      {/* RGB Background Animation Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob [animation-delay:2s]" />
      </div>

      <div className="pt-32 px-4 max-w-6xl mx-auto">
        {/* Intro Section */}
        <div className="text-center mb-20">
          <div className="relative inline-block mb-6">
             <img src="/n3.jpeg" className="w-48 h-48 rounded-2xl object-cover border-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.5)]" alt="Founder" />
             <div className="absolute -bottom-4 -right-4 bg-blue-600 p-2 rounded-lg text-xs font-bold">CEO PAIB</div>
          </div>
          <h1 className="text-6xl font-extrabold mb-6 tracking-tight">
            Innovative <span className="text-blue-500">Web Solutions</span> <br /> 
            & Artificial Intelligence
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button className="btn-boxed bg-blue-600 border-blue-800 text-white">Our YouTube</button>
            <button className="btn-boxed bg-green-600 border-green-800 text-white">WhatsApp Us</button>
            <button className="btn-boxed bg-purple-600 border-purple-800 text-white">GitHub Code</button>
          </div>
        </div>

        {/* AI & Web Article */}
        <section className="glass-card p-10 mb-20">
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">The Scope of AI & Web Development</h2>
          <div className="grid md:grid-cols-2 gap-10 leading-relaxed text-gray-300">
            <p>
              Artificial Intelligence (AI) has transitioned from a futuristic concept to the backbone of modern software. At PAIB Software House Bhawana, we integrate neural networks and machine learning models directly into web architectures. The scope is massive: from predictive user experiences to automated code generation.
            </p>
            <p>
              Modern Web Development is no longer about static pixels. It is about dynamic, fast, and responsive ecosystems. Using Next.js and TypeScript, we build platforms that are scalable, secure, and ready for the AI-driven future.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}