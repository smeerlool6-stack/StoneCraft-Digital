import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Star, Shield, Hammer, HardHat, CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";

import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";
import heroProject from "@assets/fence_before_after_optimized_1773033193710.webp";
import colorbondImg from "@assets/colorbond-fence-12-300x200-1_(1)_1773033001715.jpg";
import timberImg from "@assets/timber-fence-9-1024x682-1_(1)_1773033001716.jpg";
import aluminiumImg from "@assets/aluminium-fencing-9-300x200-1_(1)_1773033001716.jpg";
import glassImg from "@assets/semi-frameless-glass-1024x682-1_(1)_1773033006997.jpg";

const ReviewsSection = lazy(() => import("@/components/ReviewsSection"));
const FooterSection = lazy(() => import("@/components/FooterSection"));

export default function Home() {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isNavTransparent, setIsNavTransparent] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavState = () => {
      const currentScrollY = window.scrollY;
      setIsNavTransparent(currentScrollY < 50);
      setIsNavVisible(!(currentScrollY > lastScrollY && currentScrollY > 100));
      lastScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 ${isNavVisible ? "translate-y-0" : "-translate-y-full"} ${isNavTransparent ? "bg-transparent border-transparent" : "bg-white/95 backdrop-blur-sm border-b border-slate-200"}`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer bg-white p-1 rounded shadow-sm" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src={logo} alt="Vanguard Fencing" className="h-12 w-auto" loading="lazy" decoding="async" width="200" height="48" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`font-heading font-bold uppercase tracking-wider transition-colors border-b-2 ${isNavTransparent ? "border-transparent text-white hover:text-primary" : "border-transparent text-slate-900 hover:text-primary"}`}>Home</button>
            <button onClick={() => scrollToSection("services")} className={`font-heading font-bold uppercase tracking-wider transition-colors border-b-2 ${isNavTransparent ? "border-transparent text-white hover:text-primary" : "border-transparent text-slate-900 hover:text-primary"}`}>Services</button>
            <button onClick={() => scrollToSection("reviews")} className={`font-heading font-bold uppercase tracking-wider transition-colors border-b-2 ${isNavTransparent ? "border-transparent text-white hover:text-primary" : "border-transparent text-slate-900 hover:text-primary"}`}>Reviews</button>
          </div>
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6 shadow-lg"><Phone className="mr-2 h-4 w-4" /> 0477 194 480</Button>
          </a>
        </div>
      </nav>

      <section className="relative min-h-[90vh] w-full overflow-hidden flex items-center pt-20">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800" />
        <div className="absolute inset-0 z-0 opacity-20"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,119,198,0.3)_0%,_rgba(255,119,182,0)_50%)]" /></div>
        <div className="absolute inset-0 z-10 bg-slate-950/40" />
        <div className="relative z-10 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-12">
          <div className="text-left text-white space-y-6">
            <div className="inline-block px-4 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-primary-foreground text-sm font-bold tracking-widest uppercase mb-4">Expert Fencing Solutions</div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight uppercase">Fencing Near Me <br /><span className="text-white text-4xl md:text-6xl italic">Werribee & Melbourne</span></h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-xl font-light leading-relaxed">Vanguard Fencing Werribee. <br />Specialising in <span className="text-primary font-bold uppercase tracking-tight">colorbond fencing melbourne</span>, glass pool, and timber solutions.</p>
            <div className="flex gap-4 pt-4">
              <button onClick={() => scrollToSection("contact")} className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-lg text-white uppercase tracking-widest bg-primary hover:bg-primary/90 rounded-2xl transition-all shadow-2xl">Get a Free Quote<ArrowRight className="w-5 h-5" /></button>
              <a href="tel:0477194480"><Button size="lg" variant="outline" className="h-14 px-8 border-white text-white hover:bg-white hover:text-slate-950 font-bold uppercase tracking-wider"><Phone className="mr-2 h-5 w-5" />0477 194 480</Button></a>
            </div>
          </div>
          <div className="w-full"><QuoteForm /></div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[{ title: "7+ Years Experience", icon: <HardHat className="w-8 h-8" /> }, { title: "Fast Installation", icon: <Hammer className="w-8 h-8" /> }, { title: "Affordable Pricing", icon: <CheckCircle2 className="w-8 h-8" /> }, { title: "Locally Owned", icon: <Shield className="w-8 h-8" /> }].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary hover:shadow-md transition-all">
                <div className="text-primary mb-4">{item.icon}</div>
                <span className="font-bold text-slate-900 text-lg uppercase tracking-tight">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter">Types of Fencing We Offer</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">Residential and Commercial solutions built to withstand the Melbourne climate.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[{ title: "Colorbond Fencing", img: colorbondImg, desc: "One of the most trusted options for Australian homes. Strong, stylish, and fire-resistant.", link: "/colorbond-fencing" }, { title: "Pool Fencing", img: glassImg, desc: "Standard and frameless glass pool fencing meeting strict Victorian safety regulations.", link: "/glass-pool-fencing" }, { title: "Aluminium Slat Fencing", img: aluminiumImg, desc: "Modern look with minimal maintenance. Resistant to rust and corrosion.", link: "/aluminium-fencing" }, { title: "Timber Fencing", img: timberImg, desc: "Classic charm and privacy using premium hardwood materials built to last.", link: "/timber-fencing" }].map((service, index) => (
              <Link key={index} href={service.link}>
                <div className="relative group overflow-hidden rounded-3xl h-[300px] md:h-[400px] cursor-pointer shadow-xl">
                  <img src={service.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={service.title} loading="lazy" decoding="async" width="400" height="300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="w-6 h-6 text-primary fill-primary" />
                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-white uppercase tracking-wider">{service.title}</h3>
                    </div>
                    <p className="text-white/80 line-clamp-2">{service.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 tracking-tighter uppercase leading-tight">Your Trusted Fencing <br /><span className="text-primary">Contractors in Werribee</span></h2>
              <p className="text-lg text-slate-600 leading-relaxed">At Vanguard Fencing, we deliver custom fencing solutions built to withstand time, weather, and everyday life. With over 7 years of expertise, we've mastered the art of blending security, privacy, and contemporary design.</p>
            </div>
            <div className="relative w-full">
              <img src={heroProject} className="rounded-3xl shadow-2xl border-8 border-slate-200 object-cover w-full h-auto max-w-full" alt="Professional Fencing Installation" loading="lazy" decoding="async" width="500" height="400" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter">Areas We Service</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">Vanguard Fencing provides professional fence installation services across Melbourne's Western suburbs.</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[{ location: "Werribee", description: "Our home base serving Werribee and surrounding suburbs with expert fencing solutions." }, { location: "Tarneit", description: "Professional fence installation for residential and commercial properties in Tarneit." }, { location: "Point Cook", description: "Quality fencing services including Colorbond, timber, and pool fencing in Point Cook." }, { location: "Hoppers Crossing", description: "Fast and reliable fence installation and repairs for Hoppers Crossing properties." }, { location: "Truganina", description: "Expert fencing contractors serving Truganina with premium materials and workmanship." }, { location: "Melbourne", description: "Comprehensive fencing services across Melbourne's western region with 7+ years experience." }].map((area, index) => (
                <div key={index} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-heading font-bold text-slate-900 uppercase tracking-tight mb-2">{area.location}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{area.description}</p>
                </div>
              ))}
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <p className="text-slate-700 leading-relaxed text-center">No matter where you are in Melbourne's western suburbs, <span className="font-bold">Vanguard Fencing</span> is ready to deliver exceptional fencing services. Whether you need <span className="font-semibold">Colorbond fencing, timber fencing, glass pool fencing,</span> or <span className="font-semibold">aluminium slat fencing</span>, our experienced team has the expertise to complete your project on time and within budget. <span className="font-bold">Contact us today for a free on-site quote!</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-heading font-bold text-center mb-16 uppercase tracking-tighter">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[{ q: "How long does it take to install a fence?", a: "Most fence installations take 2–5 days, but this depends on fence type, ground conditions, and weather. We'll provide a customised timeline when we quote you." }, { q: "Do I need council approval for a new fence?", a: "In many cases, no. But you may need approval if your fence is over 2m high, is on a corner block, or falls within a heritage area." }, { q: "What is the average cost of a new fence?", a: "Typical fencing costs range from $100 to $180/m, depending on the material, height and design. Vanguard Fencing offers fixed-price quotes so there are no hidden fees." }].map((faq, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 hover:border-primary/20 transition-colors bg-slate-50/50">
                <h4 className="text-xl font-bold mb-4 text-slate-900">{faq.q}</h4>
                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 md:py-32 bg-white" />}>
        <ReviewsSection />
      </Suspense>

      <Suspense fallback={<div className="bg-slate-950 text-white py-16" />}>
        <FooterSection />
      </Suspense>
    </div>
  );
}
