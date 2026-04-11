import { Link } from "wouter";
import { Star, Shield, Hammer, HardHat, CheckCircle2 } from "lucide-react";
import heroProject from "@assets/fence_before_after_optimized_1773033193710.webp";
import colorbondImg from "@assets/colorbond-fence-12-300x200-1_(1)_1773033001715.jpg";
import timberImg from "@assets/timber-fence-9-1024x682-1_(1)_1773033001716.jpg";
import aluminiumImg from "@assets/aluminium-fencing-9-300x200-1_(1)_1773033001716.jpg";
import glassImg from "@assets/semi-frameless-glass-1024x682-1_(1)_1773033006997.jpg";

export default function ServicesSection() {
  return (
    <>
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
    </>
  );
}
