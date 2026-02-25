import { Code2, MonitorPlay, Database, Languages, MessageCircle, Ear } from "lucide-react";
import computerImg from "@/assets/images/computer-skills.jpg";
import languageImg from "@/assets/images/language-skills.jpg";

export default function Skills() {
  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 text-white pt-24 pb-32 px-4 rounded-b-[3rem] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto text-center relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Programs & Skills</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            At Bright Future, we focus on two core pillars of modern education: technological fluency and global communication.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-16 space-y-24">
        
        {/* Computer Skills Section */}
        <section className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 lg:p-16 border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors duration-700"></div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                  <MonitorPlay className="w-4 h-4" /> Tech Department
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Computer Skills</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  We prepare students for the digital age. From basic computer literacy to advanced programming, our tech curriculum is designed to build problem-solvers and innovators.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-3 rounded-xl h-fit">
                    <Code2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Coding & Programming</h3>
                    <p className="text-slate-600">Students learn Python, JavaScript, and HTML/CSS to build their own applications and websites.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-3 rounded-xl h-fit">
                    <Database className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Data & Analytics</h3>
                    <p className="text-slate-600">Understanding how to gather, process, and interpret data using modern software tools.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-3 rounded-xl h-fit">
                    <MonitorPlay className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Digital Literacy & Safety</h3>
                    <p className="text-slate-600">Mastering productivity software, responsible internet usage, and basic cybersecurity principles.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] shadow-lg">
                <img 
                  src={computerImg} 
                  alt="Students coding in lab" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Language Skills Section */}
        <section className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 lg:p-16 border border-slate-100 relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10 group-hover:bg-accent/10 transition-colors duration-700"></div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] shadow-lg">
                <img 
                  src={languageImg} 
                  alt="Students learning languages" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent-foreground text-sm font-bold mb-4">
                  <Languages className="w-4 h-4 text-accent" /> Languages Department
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Language Skills</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Communication is the key to global success. Our immersive language programs foster fluency, cultural appreciation, and confident expression.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 p-3 rounded-xl h-fit">
                    <MessageCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Conversational Fluency</h3>
                    <p className="text-slate-600">Emphasis on speaking and active listening in English, Spanish, and Mandarin through interactive sessions.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 p-3 rounded-xl h-fit">
                    <Languages className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Advanced Grammar & Writing</h3>
                    <p className="text-slate-600">Developing strong structural foundations for professional and academic writing.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 p-3 rounded-xl h-fit">
                    <Ear className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Cultural Immersion</h3>
                    <p className="text-slate-600">Learning language through literature, media, and cultural studies to understand context and nuance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}