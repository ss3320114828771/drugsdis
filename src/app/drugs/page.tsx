import Navbar from "@/components/Navbar";

export default function DrugsAwareness() {
  const data = [
    { img: "/d1.jpeg", title: "Physical Decay", desc: "Drugs rapidly deteriorate internal organs and skin health." },
    { img: "/d2.jpeg", title: "Mental Collapse", desc: "Neurological pathways are permanently damaged by chemical abuse." },
    { img: "/d3.jpeg", title: "Social Isolation", desc: "Addiction breaks families and destroys community standing." },
    { img: "/sss.jpeg", title: "Fatal Risks", desc: "Overdose is a leading cause of preventable death globally." },
  ];

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="pt-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-red-600 text-center mb-12">STOP THE CYCLE</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((item, i) => (
            <div key={i} className="glass-card p-4 hover:border-red-500/50 transition-all group">
              <div className="overflow-hidden rounded-xl mb-4 h-64">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Awareness" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <article className="mt-16 glass-card p-8 border-l-4 border-red-600">
          <h3 className="text-3xl font-bold mb-4">The Grave Disadvantages of Drugs</h3>
          <p className="text-gray-300 leading-loose">
            Drug abuse is a silent killer that targets the youth. Beyond the health risks, it drains economic resources and halts personal growth. Our software house stands against substance abuse, advocating for a healthy, focused mind capable of mastering technology and building the future.
          </p>
        </article>
      </div>
    </main>
  );
}