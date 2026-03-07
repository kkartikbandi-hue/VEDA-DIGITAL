import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { GlassForm } from "@/components/ui/GlassForm";
import { ActionButton } from "@/components/ui/ActionButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] selection:bg-[#00F5FF] selection:text-black">
      {/* Premium Minimal Navigation */}
      <nav className="fixed top-0 inset-x-0 w-full z-50 p-6 md:px-12 mix-blend-difference pointer-events-none">
        <div className="container mx-auto flex justify-between items-center pointer-events-auto">
          <div className="font-medium text-2xl tracking-tight text-white flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white" />
            Veda.
          </div>
          <button className="text-white/70 hover:text-white transition-colors text-sm tracking-wide">
            Menu
          </button>
        </div>
      </nav>

      <Hero />
      <About />
      <Services />

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-32 mb-20 relative z-20 border-t border-white/5 mt-10">
        <div className="max-w-xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">Start Your Transition.</h2>
          <p className="text-white/50 text-lg md:text-xl font-light">
            Architecting the transition from manual operations to autonomous excellence.
          </p>
        </div>
        
        <div className="max-w-md mx-auto relative flex flex-col items-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00F5FF]/10 to-[#6200EA]/10 blur-[100px] pointer-events-none" />
          <div className="relative z-10 w-full rounded-[2.5rem] border border-white/10 bg-white/[0.02] backdrop-blur-[20px] p-6 shadow-2xl">
            <GlassForm />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-white/30 text-sm font-light">
        <div className="container mx-auto">
          <p>© 2026 Veda Digital. The Intelligence of Growth.</p>
        </div>
      </footer>

      <ActionButton />
    </main>
  );
}
