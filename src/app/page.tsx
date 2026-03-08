"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Code2, Megaphone, Mail, Phone, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Bot,
    title: "AI & AGENTIC WORKFLOWS",
    description: "Integrating custom AI Agents (Veda Core) to autonomously handle operations, support, and RAG intelligence.",
    color: "#0066FF",
  },
  {
    icon: Code2,
    title: "PREMIUM WEB DEVELOPMENT",
    description: "High-performance, SEO-optimized digital ecosystems managed end-to-end (The Next.js/Vercel standard).",
    color: "#CCFF00",
  },
  {
    icon: Megaphone,
    title: "SOCIAL MEDIA MANAGEMENT",
    description: "Comprehensive digital presence strategy, content distribution, and brand positioning across all channels.",
    color: "#FFFFFF",
  },
];

const steps = [
  { phase: "01", title: "Foundation", description: "Establishing the core digital infrastructure and initial AI understanding." },
  { phase: "02", title: "Integration", description: "Connecting essential cognitive services into the business layer." },
  { phase: "03", title: "Creation", description: "Deploying high-performance websites and digital assets." },
  { phase: "04", title: "Automation", description: "Mapping and converting repetitive processes into autonomous scripts." },
  { phase: "05", title: "Workflows", description: "Developing complex agentic chains working cohesively." },
  { phase: "06", title: "Strategy", description: "Data-driven social media growth and overall brand positioning." },
  { phase: "07", title: "Monetization", description: "Scaling revenue through optimized performance and frictionless ecosystems." },
];

const techStack = [
  "OpenAI", "Anthropic", "Google Gemini", "Make.com", "Zapier", "Hugging Face", "Next.js"
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    objective: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Audit request submitted successfully. We will syntheize your profile and respond shortly.");
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      
      {/* ================= HERO SECTION ================= */}
      <section id="home" className="relative h-[calc(100vh-80px)] min-h-[700px] flex flex-col justify-center overflow-hidden snap-start">
        {/* 3D Pulsing Neural Mesh Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40">
          <Image
            src="/image_1.png"
            alt="Neural Brain Mesh"
            fill
            priority
            className="object-contain animate-pulse-slow mix-blend-screen mix-blend-lighten"
            style={{ animationDuration: "8s" }}
          />
          {/* Glow Effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#0066FF] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-[#CCFF00] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10 pb-20">
          <div className="max-w-4xl text-left md:text-center md:mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide text-white/80">
                Entering the Agentic Era
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-6 font-space selection:bg-[#CCFF00] selection:text-black">
              Beyond Automation.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#0066FF]">
                Autonomy.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 mb-8 font-light max-w-2xl md:mx-auto leading-relaxed">
              Architecting your entire digital footprint for the Agentic Era.
            </p>

            <p className="text-lg md:text-xl text-white/90 mb-12 font-medium max-w-3xl md:mx-auto border-l-2 border-[#0066FF] pl-6 md:border-l-0 md:pl-0 md:border-t-2 md:pt-6">
              We replace 20+ hours of manual friction with autonomous precision.{" "}
              <span className="text-[#CCFF00]">Build, Manage, Scale.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start md:justify-center">
              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, 'services')}
                className="bg-[#CCFF00] hover:bg-[#b3ff00] text-black font-bold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 group"
              >
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="bg-transparent border border-white/20 hover:border-white/50 text-white font-bold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all hover:bg-white/5 backdrop-blur-sm"
              >
                Request AI Audit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section id="services" className="py-24 md:py-32 relative snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-[#0066FF] font-black tracking-widest uppercase text-sm mb-4">
              The Digital Footprint
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-white mb-6 font-space tracking-tight">
              Core Pillars
            </h3>
            <p className="text-xl text-white/70 max-w-3xl mx-auto font-light">
              An interconnected ecosystem designed for scale. Where design, development, and artificial intelligence converge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-[#111] border border-white/10 p-10 rounded-3xl hover:border-white/30 transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 w-full h-1"
                  style={{ backgroundColor: service.color }}
                ></div>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon
                    size={32}
                    style={{ color: service.color }}
                    className="group-hover:scale-110 transition-transform"
                  />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4 tracking-wide">
                  {service.title}
                </h4>
                <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= THE LAB SECTION ================= */}
      <section id="the-lab" className="py-24 md:py-32 relative bg-[#050505] snap-start border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center md:text-left mb-20 border-b border-white/10 pb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6 font-space tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-white">
              The Veda Intelligence Lab
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl font-light">
              A transparent look into our methodology. From foundational architecture to total ecosystem autonomy.
            </p>
          </div>

          <div className="mb-32">
            <h3 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
              <span className="w-12 h-1 bg-[#0066FF] block"></span>
              Our Process: The 7-Step Roadmap
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-[#111] border border-white/5 p-8 rounded-2xl hover:border-[#CCFF00]/50 transition-colors duration-300 relative group overflow-hidden"
                >
                  <div className="text-6xl font-black text-white/5 absolute -top-4 -right-4 transition-transform group-hover:scale-110 group-hover:text-white/10">
                    {step.phase}
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-[#CCFF00]">
                    {step.title}
                  </h4>
                  <p className="text-white/60 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-white">
              <span className="w-12 h-1 bg-[#CCFF00] block"></span>
              The Tech We Wield
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {techStack.map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-black border border-white/20 hover:border-[#0066FF] hover:bg-[#0066FF]/5 p-6 rounded-xl flex items-center justify-center transition-all cursor-crosshair group"
                >
                  <span className="font-bold tracking-wider text-white/80 group-hover:text-white transition-colors">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="py-24 md:py-32 snap-start relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-6 font-space tracking-tight">
              Ready to Architect Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-[#CCFF00]">
                Transition?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto font-light">
              Let's evaluate your current digital friction and design an autonomous future.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
            {/* Left Column: Direct Contact */}
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-white mb-8 border-l-4 border-[#0066FF] pl-4">
                Direct Comm-Link
              </h3>
              <div className="space-y-6">
                <a
                  href="https://wa.me/919226204544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col p-6 bg-[#111] hover:bg-white/5 border border-white/10 rounded-2xl transition-all hover:border-[#25D366]/50"
                >
                  <div className="flex items-center gap-4 text-[#25D366] mb-2 font-bold group-hover:translate-x-2 transition-transform">
                    <MessageCircle size={28} />
                    WhatsApp Priority
                  </div>
                  <p className="text-white/60 pl-11 group-hover:text-white/80">
                    Immediate response protocol active.
                  </p>
                </a>

                <a
                  href="tel:9226204544"
                  className="group flex flex-col p-6 bg-[#111] hover:bg-white/5 border border-white/10 rounded-2xl transition-all hover:border-[#CCFF00]/50"
                >
                  <div className="flex items-center gap-4 text-white mb-2 font-bold group-hover:translate-x-2 transition-transform">
                    <Phone size={28} className="text-[#CCFF00]" />
                    +91 9226204544
                  </div>
                  <p className="text-white/60 pl-11 group-hover:text-white/80">
                    Direct voice alignment channel.
                  </p>
                </a>

                <a
                  href="mailto:vedadigital07@gmail.com"
                  className="group flex flex-col p-6 bg-[#111] hover:bg-white/5 border border-white/10 rounded-2xl transition-all hover:border-[#0066FF]/50"
                >
                  <div className="flex items-center gap-4 text-white mb-2 font-bold group-hover:translate-x-2 transition-transform">
                    <Mail size={28} className="text-[#0066FF]" />
                    vedadigital07@gmail.com
                  </div>
                  <p className="text-white/60 pl-11 group-hover:text-white/80">
                    Detailed architecture proposals.
                  </p>
                </a>
              </div>
            </div>

            {/* Right Column: AI Audit Form */}
            <div className="bg-[#050505] p-8 md:p-12 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0066FF] opacity-10 blur-[80px] pointer-events-none rounded-full translate-x-1/2 -translate-y-1/2"></div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-space">
                Request Your AI Strategy Audit
              </h3>
              <p className="text-white/50 mb-8 font-light text-sm">
                Enter your constraints below. Our core systems will parse your entry.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white/70 tracking-wide mb-2 uppercase">
                    Initiator Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black/50 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] transition-colors"
                    placeholder="John Matrix"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/70 tracking-wide mb-2 uppercase">
                      Comm Link (Email)
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-black/50 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] transition-colors"
                      placeholder="john@synthetic.ai"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 tracking-wide mb-2 uppercase">
                      Entity Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-black/50 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00] transition-colors"
                      placeholder="Cybernetics Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/70 tracking-wide mb-2 uppercase">
                    Current Bottleneck / Objective
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-black/50 border border-white/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#0066FF] focus:ring-1 focus:ring-[#0066FF] transition-colors resize-none"
                    placeholder="We spend 30 hours a week on manual data sorting..."
                    value={formData.objective}
                    onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#CCFF00] hover:bg-[#b3ff00] text-black font-bold text-lg px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] active:scale-95 group uppercase tracking-widest"
                >
                  Initialize Audit
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
