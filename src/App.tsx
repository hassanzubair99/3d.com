/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Award, Crown, X, Instagram, Linkedin, Twitter, Mail } from 'lucide-react';

function Reveal({ children, className }: { children: React.ReactNode, className?: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className || ''} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const navLinks = [
    { name: 'Projects', href: '#' },
    { name: 'Studio', href: '#' },
    { name: 'Offerings', href: '#' },
    { name: 'Inquire', href: '#' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Background Video (Only on Hero) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 opacity-50"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Video Overlay */}
      <div className="fixed inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%),linear-gradient(to_bottom,transparent_60%,rgba(0,0,0,0.8)_100%)]" />

      {/* Content */}
      <div className="relative z-20 w-full">
        {/* Navbar */}
        <header className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
          <h1 className="font-podium text-2xl font-bold tracking-wider uppercase sm:text-3xl">VANGUARD</h1>
          
          <nav className="hidden md:flex gap-8 font-inter text-sm uppercase tracking-widest text-white/80">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2 border border-white/30 px-6 py-3 text-xs uppercase tracking-widest hover:border-white/60 hover:bg-white/10 transition"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden flex flex-col items-end gap-1.5"
          >
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-4 h-0.5 bg-white" />
          </button>
        </header>

        {/* Hero Section */}
        <section className="h-[calc(100vh-80px)] flex items-center justify-center px-6 sm:px-10 lg:px-16">
          <div className="w-full max-w-7xl">
            <div className="animate-fade-up mb-6 flex items-center gap-2 lg:mb-8">
              <Crown className="w-4 h-4 text-white/70" />
              <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
                World-Class Digital Collective
              </span>
            </div>

            <h2 className="animate-fade-up-delay-1 font-podium text-[clamp(2.8rem,8vw,7rem)] uppercase leading-[0.92] tracking-tight">
              Design.
              <br />
              Disrupt.
              <br />
              Conquer.
            </h2>

            <p className="animate-fade-up-delay-2 mt-6 max-w-md font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
              We build fierce brand identities<br />
              that don't just turn heads -- <strong className="font-bold text-white">they lead.</strong>
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex items-center gap-8">
              <button className="group flex items-center gap-3 bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black hover:bg-neutral-200 transition-colors sm:px-8">
                See Our Work
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              
              <div className="hidden items-center gap-4 sm:flex">
                <Award className="w-8 h-8 text-white/40" />
                <div className="font-inter text-[10px] leading-tight uppercase tracking-widest text-white/50">
                  Top-Rated<br />
                  Brand Studio
                </div>
              </div>
            </div>

            <footer className="mt-12 border-t border-white/10 pt-12">
              <div className="animate-fade-up-delay-4 flex items-center gap-16 lg:gap-24">
                {[
                  { val: '250+', label: 'Brands Transformed' },
                  { val: '95%', label: 'Client Retention' },
                  { val: '10+', label: 'Years in the Game' },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <div className="font-inter text-4xl font-bold tracking-tighter text-white lg:text-5xl">
                      {stat.val}
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-white/40">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </footer>
          </div>
        </section>

        {/* Offerings Section */}
        <Reveal>
            <section className="bg-white text-black py-24 px-6 sm:px-10 lg:px-16 min-h-[60vh] flex flex-col justify-center">
                <div className="max-w-7xl mx-auto w-full">
                    <h3 className="font-podium text-5xl uppercase tracking-tight mb-16">Offerings</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 font-inter">
                        {['Branding', 'Digital Products', 'Motion Design', 'Strategy', 'Experience Design', 'Development'].map((item) => (
                            <div key={item} className="border-t border-black pt-8">
                                <h4 className="text-xl font-bold uppercase tracking-wide">{item}</h4>
                                <p className="mt-4 text-neutral-600 leading-relaxed">Crafting high-impact solutions with precision and creative boldness to elevate your business.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Reveal>

        {/* Our Approach Section */}
        <Reveal>
            <section className="bg-neutral-950 text-white py-24 px-6 sm:px-10 lg:px-16 min-h-[60vh] flex items-center">
                <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
                    <h3 className="font-podium text-5xl uppercase tracking-tight">Our Philosophy</h3>
                    <div className="font-inter space-y-8 text-neutral-300 text-lg">
                        <p>We believe in challenging the industry status quo. By merging analytical rigor with aesthetic daring, we create brand identities that not only look incredible but perform at the highest level.</p>
                        <p>Every project starts with a deep dive into your core values to ensure the final output is authentic, transformative, and designed for longevity.</p>
                    </div>
                </div>
            </section>
        </Reveal>

        {/* Final CTA */}
        <section className="bg-black text-white py-32 px-6">
            <div className="max-w-xl mx-auto">
                <h3 className="font-podium text-6xl md:text-8xl uppercase tracking-tight mb-12 text-center">Let's Talk</h3>
                {isSubmitted ? (
                    <div className="p-10 bg-neutral-900 border border-white/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center animate-fade-up">
                        <h4 className="text-3xl font-podium uppercase tracking-wide">Message Sent</h4>
                        <p className="mt-4 text-neutral-400 font-inter">We'll be in touch soon.</p>
                    </div>
                ) : (
                    <form 
                        onSubmit={handleSubmit}
                        className="p-10 bg-neutral-900 border border-white/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform transition-transform hover:rotate-y-0"
                        style={{
                            transformStyle: 'preserve-3d',
                            perspective: '1000px',
                        }}
                    >
                        <input type="text" placeholder="NAME" className="w-full bg-black border border-white/20 p-4 mb-6 focus:border-white outline-none transition-colors" required />
                        <input type="email" placeholder="EMAIL" className="w-full bg-black border border-white/20 p-4 mb-6 focus:border-white outline-none transition-colors" required />
                        <textarea placeholder="MESSAGE" className="w-full bg-black border border-white/20 p-4 mb-10 h-32 focus:border-white outline-none transition-colors" required></textarea>
                        
                        <button type="submit" className="group w-full flex items-center justify-center gap-3 bg-white px-8 py-5 text-sm font-bold uppercase tracking-[0.2em] text-black hover:bg-neutral-200 transition-colors">
                            Send Message
                        </button>
                    </form>
                )}
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-black text-white py-16 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 font-inter">
            <div className="space-y-4">
              <h4 className="font-podium text-xl uppercase tracking-wider">Vanguard</h4>
              <p className="text-white/50 text-sm">Design. Disrupt. Conquer.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-podium text-sm uppercase tracking-widest text-white/50">Follow</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white text-white/50"><Instagram /></a>
                <a href="#" className="hover:text-white text-white/50"><Twitter /></a>
                <a href="#" className="hover:text-white text-white/50"><Linkedin /></a>
              </div>
            </div>
            <div className="space-y-4 md:col-span-2">
              <h4 className="font-podium text-sm uppercase tracking-widest text-white/50">Newsletter</h4>
              <form className="flex">
                <input type="email" placeholder="YOUR EMAIL" className="bg-neutral-900 border border-white/20 p-3 text-xs w-full focus:border-white outline-none transition-colors"/>
                <button type="submit" className="bg-white text-black p-3 hover:bg-neutral-200 transition-colors"><Mail className="w-4 h-4"/></button>
              </form>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-xs font-inter">
            &copy; 2026 VANGUARD. All rights reserved.
          </div>
        </footer>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col justify-center bg-black/95 p-6 backdrop-blur-sm transition-all duration-500 ${
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <header className="absolute top-0 left-0 w-full flex items-center justify-between p-6 pt-5">
            <h1 className="font-podium text-2xl font-bold tracking-wider uppercase sm:text-3xl">VANGUARD</h1>
            <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8" />
            </button>
        </header>

        <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
                <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-podium text-4xl uppercase sm:text-5xl"
                    style={{
                        transitionDelay: `${i * 80 + 100}ms`,
                        opacity: isMenuOpen ? 1 : 0,
                        transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease-out'
                    }}
                >
                    {link.name}
                </a>
            ))}
            
            <a
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className="mt-6 flex items-center gap-2 border border-white/30 px-8 py-4 uppercase tracking-widest transition"
              style={{
                transitionDelay: `${4 * 80 + 100}ms`,
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s ease-out'
              }}
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
        </nav>
      </div>
    </div>
  );
}
