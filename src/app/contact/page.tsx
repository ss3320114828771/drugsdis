import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <main className="min-h-screen pt-32 px-6">
      <Navbar />
      <div className="max-w-4xl mx-auto glass-card p-10">
        <h2 className="text-3xl font-bold mb-8">Get In Touch & Suggestions</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500" />
            <textarea placeholder="Your Suggestion" rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-blue-500"></textarea>
            <button className="w-full bg-blue-600 py-4 rounded-xl font-bold">Submit Message</button>
          </form>
          
          <div className="space-y-6">
            <h3 className="text-xl font-bold underline underline-offset-8">Social Connections</h3>
            <div className="grid grid-cols-2 gap-4">
               <a href="#" className="p-4 bg-red-600/20 text-red-500 rounded-xl text-center font-bold border border-red-600/50">YouTube</a>
               <a href="#" className="p-4 bg-green-600/20 text-green-500 rounded-xl text-center font-bold border border-green-600/50">WhatsApp</a>
               <a href="#" className="p-4 bg-blue-600/20 text-blue-500 rounded-xl text-center font-bold border border-blue-600/50">Facebook</a>
               <a href="#" className="p-4 bg-gray-600/20 text-gray-300 rounded-xl text-center font-bold border border-white/50">GitHub</a>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden shadow-xl">
               <iframe className="w-full h-48" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video player"></iframe>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}