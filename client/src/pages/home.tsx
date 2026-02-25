import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Code, Globe, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/images/hero.jpg";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-50 -z-10" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 -z-10" />

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Admissions open for 2025
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 leading-[1.1]">
                Build Your <span className="text-primary italic">Bright Future</span> Today
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                We specialize in equipping students with the most in-demand skills of the 21st century. Master computer technology and global languages in an inspiring, modern environment.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="rounded-full h-14 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <Link href="/skills" data-testid="btn-explore-skills">
                    Explore Our Skills <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white transition-all">
                  Contact Admissions
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-slate-200/60">
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-slate-900">50+</p>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Expert Teachers</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-slate-900">2k+</p>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Students</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-slate-900">100%</p>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Success Rate</p>
                </div>
              </div>
            </div>

            <div className="relative lg:h-[600px] flex items-center justify-center">
              {/* Image Decorator Frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-[2.5rem] transform rotate-3 scale-105 -z-10 transition-transform duration-500 hover:rotate-6"></div>
              
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
                <img 
                  src={heroImg} 
                  alt="Students learning together" 
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 delay-500">
                  <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Laptop className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Modern Labs</p>
                    <p className="text-sm text-slate-500">State of the art tech</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Why Choose Bright Future?</h2>
            <p className="text-slate-600 text-lg">We provide a comprehensive learning experience focused on practical, real-world applications.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-3xl p-8 hover:bg-slate-100 transition-colors border border-slate-100">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Code className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Tech-Forward Approach</h3>
              <p className="text-slate-600 leading-relaxed">Our curriculum is continuously updated to reflect the latest in computer science, coding, and digital literacy.</p>
            </div>
            
            <div className="bg-slate-50 rounded-3xl p-8 hover:bg-slate-100 transition-colors border border-slate-100">
              <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <Globe className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Global Perspective</h3>
              <p className="text-slate-600 leading-relaxed">Immersive language programs designed to make our students fluent and confident global communicators.</p>
            </div>
            
            <div className="bg-slate-50 rounded-3xl p-8 hover:bg-slate-100 transition-colors border border-slate-100">
              <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Faculty</h3>
              <p className="text-slate-600 leading-relaxed">Learn from passionate educators with industry experience who are dedicated to your child's success.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}