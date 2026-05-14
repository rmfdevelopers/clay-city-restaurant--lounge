'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Utensils, 
  Palette, 
  MapPin, 
  Mail, 
  Instagram, 
  Phone, 
  CheckCheck, 
  ArrowRight, 
  Loader2, 
  ImageOff, 
  Menu, 
  X,
  Map,
  Flame,
  Users
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-QUOTE
// Typography Personality: mono-accent

const brief = {
  brand: {
    name: "Clay City Restaurant & Lounge",
    tagline: "Heaven to food lovers.",
    description: "A retro African cultural lounge where tradition meets luxury, serving authentic flavors in a rustic, matte-black aesthetic across Lagos, Ibadan, and Abeokuta.",
    industry: "food",
    region: "nigeria"
  },
  colors: {
    primary: "#0F0F0F",
    secondary: "#D2691E",
    accent: "#F4A460"
  },
  heroImage: {
    url: "https://images.unsplash.com/photo-1699371830460-62f0c16ebdea?q=80&w=2000"
  }
};

const products = [
  {
    name: "Clay Pot Native Rice",
    description: "Slow-cooked heritage rice seasoned with local spices and smoked fish.",
    price: "₦7,500",
    image: "https://images.unsplash.com/photo-1777613112957-87db054297d8?q=80&w=1000"
  },
  {
    name: "The Chieftain's Grill",
    description: "A massive assortment of premium smoked meats, yam fries, and spicy dip.",
    price: "₦95,000",
    image: "https://images.unsplash.com/photo-1702827496401-216be3f435d0?q=80&w=1000"
  },
  {
    name: "Fisherman's Platter",
    description: "Fresh catch from the coast, grilled with spicy local herbs and lemon.",
    price: "₦45,000",
    image: "https://images.unsplash.com/photo-1557267725-c530b236f446?q=80&w=1000"
  },
  {
    name: "Abeokuta Special Amala",
    description: "Smooth Amala served with authentic Gbegiri, Ewedu, and premium beef.",
    price: "₦5,500",
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=1000"
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1592494804071-faea15d93a8a?q=80&w=1000",
  "https://images.unsplash.com/photo-1672865362670-b22b90b1fb95?q=80&w=1000",
  "https://images.unsplash.com/photo-1734362815901-24bdeb199da5?q=80&w=1000",
  "https://images.unsplash.com/photo-1715430395882-5dc606c689ba?q=80&w=1000",
  "https://images.unsplash.com/photo-1741850820078-bd14aa710eef?q=80&w=1000",
  "https://images.unsplash.com/photo-1774126669582-75a733fc7642?q=80&w=1000"
];

const features = [
  {
    title: "Authentic Flavors",
    description: "Our recipes are passed down through generations, preserving the true soul of African cooking.",
    icon: Utensils
  },
  {
    title: "Cultural Ambience",
    description: "Immerse yourself in a dark Afrocentric aesthetic with hand-painted rustic accents.",
    icon: Palette
  },
  {
    title: "Prime Locations",
    description: "Experience the vibe in Ibadan, Lagos, and Abeokuta’s most exclusive lounges.",
    icon: MapPin
  }
];

const stats = [
  { number: "200+", label: "Happy Clients", icon: Users },
  { number: "3", label: "Major Cities", icon: Map },
  { number: "15", label: "Signature Dishes", icon: Flame }
];

const testimonials = [
  { name: "Babatunde Adeyemi", text: "The Amala here takes me back to my roots. Best in Ibadan, hands down.", role: "Food Critic" },
  { name: "Chidi Okoro", text: "The matte black aesthetic is stunning. A perfect place for a premium lounge experience.", role: "Regular Guest" },
  { name: "Folake Balogun", text: "Clay City is truly heaven for food lovers. The flavors are unmatched.", role: "Lagos Foodie" }
];

// --- HOOKS ---

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
}

function useTypewriter(text: string, speed = 55) {
  const [display, setDisplay] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplay(prev => prev + text.charAt(i));
        i++;
      } else clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return display;
}

// --- COMPONENTS ---

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-primary via-secondary/20 to-primary ${className}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const SectionDivider = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className="py-24 px-8 text-center bg-secondary/8 border-y border-secondary/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--secondary)/10,transparent_70%)]" />
      <p className={`relative font-heading text-3xl md:text-5xl font-black text-white max-w-3xl mx-auto leading-tight transition-all duration-1000 ${isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
        &ldquo;Heaven to food lovers.&rdquo;
      </p>
      <p className="relative text-white/30 mt-5 text-xs tracking-[0.5em] uppercase">Clay City Restaurant & Lounge</p>
    </div>
  );
};

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const typedText = useTypewriter("Experience the Soul of African Cuisine.");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="relative">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-primary/95 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary flex items-center justify-center font-bold text-black rounded-lg">CL</div>
            <span className="font-heading text-xl font-bold tracking-tighter uppercase hidden sm:block">Clay City</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            {['Home', 'Experience', 'Menu', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 hover:text-secondary transition-colors">
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden sm:block bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-secondary hover:text-black transition-all">
              Book Table
            </a>
            <button onClick={() => setMobileMenu(true)} className="md:hidden text-white">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAV */}
      <div className={`fixed inset-0 z-[60] bg-primary transition-transform duration-500 transform ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-between items-center">
          <div className="font-heading text-2xl font-bold">CLAY CITY</div>
          <button onClick={() => setMobileMenu(false)}><X size={32} /></button>
        </div>
        <div className="flex flex-col items-center justify-center h-[70vh] gap-8">
          {['Home', 'Experience', 'Menu', 'Contact'].map((link) => (
            <a key={link} onClick={() => setMobileMenu(false)} href={`#${link.toLowerCase()}`} className="font-heading text-4xl font-black uppercase italic tracking-tighter text-white hover:text-secondary transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* HERO-D */}
      <section id="home" className="min-h-screen flex flex-col justify-center bg-primary px-6 overflow-hidden relative">
        <div className="absolute inset-0 opacity-30 grayscale mix-blend-screen pointer-events-none">
          <SafeImage src={brief.heroImage.url} alt="Clay City Interior" fill className="object-cover" priority />
        </div>
        <div className="absolute inset-0 calabash-pattern opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <h1 className="font-heading text-[12vw] md:text-[8vw] font-black text-white leading-none tracking-tighter uppercase italic">
            {typedText}<span className="text-secondary animate-pulse">_</span>
          </h1>
          <div className="mt-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-white/10 pt-8">
            <p className="text-white/40 text-base max-w-md leading-relaxed">
              From the heart of Ibadan to the streets of Lagos, we bring you the ultimate cultural dining experience. Traditional flavors meets luxury lounge lifestyle.
            </p>
            <a href="#products" className="bg-secondary text-black px-10 py-5 font-black text-lg
              shadow-[8px_8px_0px_rgba(244,164,96,0.2)]
              hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_rgba(244,164,96,0.2)]
              transition-all duration-200 shrink-0 uppercase tracking-widest">
              View Menu
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES - BENTO */}
      <section id="experience" className="py-32 px-6 bg-primary relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-20">
            <p className="text-secondary font-mono text-xs tracking-[0.4em] uppercase mb-4 opacity-70">Clay City Experience</p>
            <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-tight">THE SOUL OF THE CITY.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-secondary/10 rounded-3xl p-10 border border-secondary/20 hover:border-secondary/40 transition-all duration-500 group min-h-[350px] flex flex-col justify-between">
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Utensils className="text-secondary" size={32} />
              </div>
              <div>
                <h3 className="font-heading text-4xl font-black text-white mb-4">AUTHENTIC FLAVORS</h3>
                <p className="text-white/50 text-lg leading-relaxed max-w-lg">Our recipes are passed down through generations, preserving the true soul of African cooking through traditional open-flame techniques.</p>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 hover:bg-white/8 hover:border-white/20 transition-all duration-500 flex flex-col justify-between group">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-secondary">
                <Palette size={24} />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2 uppercase">RUSTIC AESTHETIC</h3>
                <p className="text-white/40 text-sm">Immerse yourself in hand-painted rustic accents and premium matte-black lounge vibes.</p>
              </div>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 hover:bg-white/8 hover:border-white/20 transition-all duration-500 flex flex-col justify-between group">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-secondary">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2 uppercase">CITY PRESENCE</h3>
                <p className="text-white/40 text-sm">Now serving in Lagos, Ibadan, and Abeokuta. Bringing premium dining to your doorstep.</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-gradient-to-br from-secondary to-accent rounded-3xl p-10 flex flex-col justify-center items-center text-center group">
              <h3 className="font-heading text-5xl font-black text-black leading-none mb-6 group-hover:scale-105 transition-transform">HEAVEN TO FOOD LOVERS.</h3>
              <a href="#contact" className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-black/80 transition-colors uppercase tracking-widest">Reserve a Spot</a>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* GALLERY - CLIP WIPE */}
      <section className="py-32 bg-primary">
        <div className="px-6 max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-heading text-6xl font-black text-white">THE SANCTUARY.</h2>
          <p className="text-white/30 text-lg max-w-xs md:text-right">A glimpse into our signature Afrocentric lounge atmosphere.</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-12 px-6 snap-x snap-mandatory scrollbar-hide">
          {gallery.map((img, i) => {
            const { ref, isVisible } = useScrollReveal();
            return (
              <div key={i} ref={ref} className="snap-center shrink-0 w-[85vw] md:w-[400px] h-[550px] relative rounded-[2rem] overflow-hidden group">
                <div className={`w-full h-full transition-all duration-1000 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}>
                  <SafeImage src={img} alt={`Lounge ${i}`} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS - STAGGER EDITORIAL */}
      <section id="menu" className="py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <p className="text-secondary font-mono text-sm tracking-[0.4em] uppercase mb-4">Signature Creations</p>
            <h2 className="font-heading text-7xl font-black text-white">TASTE THE ROOTS</h2>
          </div>
          
          <div className="space-y-32">
            {products.map((p, i) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div key={i} ref={ref} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}>
                  <div className={`w-full md:w-1/2 relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : i % 2 === 0 ? 'opacity-0 -translate-x-20' : 'opacity-0 translate-x-20'}`}>
                    <div className="aspect-[4/5] relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
                      <SafeImage src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-1/2 h-1/2 bg-secondary/20 rounded-[2.5rem] -z-10 blur-3xl`} />
                  </div>
                  <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'} transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                    <span className="font-mono text-secondary text-xs font-bold tracking-[0.5em] uppercase mb-6 block">0{i + 1} — Signature</span>
                    <h3 className="font-heading text-5xl md:text-6xl font-black text-white leading-none mb-6">{p.name}</h3>
                    <p className="text-white/50 mt-5 text-xl leading-relaxed">{p.description}</p>
                    <div className={`mt-10 flex flex-col gap-6 ${i % 2 === 0 ? 'items-start' : 'items-end'}`}>
                      <span className="text-4xl font-black text-white bg-white/5 px-6 py-2 rounded-xl">{p.price}</span>
                      <a href="#contact" className="group flex items-center gap-3 text-secondary font-bold text-lg hover:gap-5 transition-all">
                        ORDER EXPERIENCE <ArrowRight />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT + STATS */}
      <section className="py-32 bg-secondary text-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="font-heading text-6xl font-black leading-none mb-8">A LEGACY OF FLAVOR.</h2>
              <p className="text-black/70 text-xl leading-relaxed mb-10">
                Clay City isn&apos;t just a restaurant; it&apos;s a cultural movement. We serve as a bridge between ancestral culinary wisdom and modern luxury aesthetics, ensuring the soul of African heritage is tasted in every bite.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-black/5 p-4 rounded-2xl border border-black/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-black/40">Heritage</p>
                  <p className="font-heading font-bold text-lg">100% Authentic</p>
                </div>
                <div className="bg-black/5 p-4 rounded-2xl border border-black/10">
                  <p className="font-mono text-xs uppercase tracking-widest text-black/40">Vibe</p>
                  <p className="font-heading font-bold text-lg">Premium Lounge</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {stats.map((s, i) => {
                const { ref, isVisible } = useScrollReveal();
                return (
                  <div key={i} ref={ref} className={`flex items-center gap-6 p-8 bg-black/5 rounded-3xl border border-black/10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                    <div className="w-16 h-16 rounded-2xl bg-black text-secondary flex items-center justify-center shrink-0">
                      <s.icon size={28} />
                    </div>
                    <div>
                      <p className="text-5xl font-heading font-black">{s.number}</p>
                      <p className="font-bold text-black/60 uppercase tracking-widest text-sm">{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - MASONRY */}
      <section className="py-32 px-6 bg-primary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-6xl font-black text-white">THE PEOPLE&apos;S VOICE</h2>
          </div>
          <div className="columns-1 md:columns-3 gap-6 space-y-6">
            {testimonials.map((t, i) => {
              const { ref, isVisible } = useScrollReveal();
              return (
                <div key={i} ref={ref} className={`break-inside-avoid bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-secondary/30 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(n => <div key={n} className="w-1.5 h-1.5 rounded-full bg-secondary" />)}
                  </div>
                  <p className="text-white/80 text-lg italic leading-relaxed mb-8">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white leading-none">{t.name}</p>
                      <p className="text-white/40 text-xs mt-1 uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT - C1 */}
      <section id="contact" className="py-32 px-6 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start relative z-10">
          <div>
            <h2 className="font-heading text-7xl font-black text-white leading-none mb-8">VISIT THE LOUNGE.</h2>
            <p className="text-white/50 text-xl leading-relaxed mb-12">
              Step into our world of authentic African hospitality. Whether you&apos;re in Lagos, Ibadan, or Abeokuta, we have a seat waiting for you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-black transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg mb-1">Locations</p>
                  <p className="text-white/40">Lagos | Ibadan | Abeokuta</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-black transition-all">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg mb-1">Social</p>
                  <a href="https://instagram.com/decrowncaterers_" target="_blank" className="text-white/40 hover:text-white transition-colors">@decrowncaterers_</a>
                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 bg-primary border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary flex items-center justify-center font-bold text-black rounded-xl text-xl">CL</div>
              <span className="font-heading text-2xl font-bold tracking-tighter uppercase">Clay City</span>
            </div>
            <p className="text-white/40 text-sm font-medium tracking-wide">A taste of home, sorted.</p>
            <div className="flex gap-8">
              {['Home', 'Menu', 'Privacy', 'Terms'].map(l => (
                <a key={l} href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">{l}</a>
              ))}
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs">© {new Date().getFullYear()} Clay City Restaurant & Lounge. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
               <Instagram size={18} className="text-white/20 hover:text-secondary cursor-pointer transition-all" />
               <Phone size={18} className="text-white/20 hover:text-secondary cursor-pointer transition-all" />
               <Mail size={18} className="text-white/20 hover:text-secondary cursor-pointer transition-all" />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-secondary/5 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden min-h-[500px]">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-50" />
        <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mb-6 border border-secondary/40 relative z-10">
          <CheckCheck size={32} className="text-secondary" />
        </div>
        <h3 className="font-heading text-4xl font-black text-white mb-3 relative z-10">Reservation Sent</h3>
        <p className="text-white/60 max-w-sm text-lg relative z-10">Our concierge will contact you shortly to confirm your booking.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white/5 p-8 sm:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="relative z-10">
        <h3 className="font-heading text-3xl font-bold text-white mb-8">RESERVE A TABLE</h3>
        <div className="space-y-4">
          {(['name', 'email', 'phone'] as const).map(field => (
            <input
              key={field}
              type={field === 'email' ? 'email' : 'text'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
              required={field !== 'phone'}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 text-sm outline-none transition-all duration-300 focus:bg-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary"
            />
          ))}
          <textarea 
            rows={4} 
            placeholder="Notes (Allergies, Celebration, etc.)"
            value={form.message}
            onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
            required
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 text-sm outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary"
          />
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-8 bg-secondary text-black py-5 rounded-2xl font-black text-lg hover:brightness-110 hover:shadow-[0_0_30px_rgba(210,105,30,0.3)] transition-all duration-300 disabled:opacity-60 flex justify-center items-center gap-3 group uppercase tracking-widest">
          {loading ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <>
              Confirm Booking <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}