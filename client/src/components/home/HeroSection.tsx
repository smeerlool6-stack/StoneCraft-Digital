import QuoteForm from "@/components/QuoteForm";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden flex items-center pt-20">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800" />
      <div className="absolute inset-0 z-0 opacity-20"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,119,198,0.3)_0%,_rgba(255,119,182,0)_50%)]" /></div>
      <div className="absolute inset-0 z-10 bg-slate-950/40" />
      <div className="relative z-10 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-12">
        <div className="text-left text-white space-y-6">
          <div className="flex items-center gap-2 cursor-pointer bg-white p-1 rounded shadow-sm w-fit">
            <img src={logo} alt="Vanguard Fencing" className="h-12 w-auto" loading="eager" decoding="async" width="200" height="48" />
          </div>
          <div className="inline-block px-4 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-primary-foreground text-sm font-bold tracking-widest uppercase mb-4">Expert Fencing Solutions</div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight uppercase">Fencing Near Me <br /><span className="text-white text-4xl md:text-6xl italic">Werribee & Melbourne</span></h1>
          <p className="text-xl md:text-2xl text-slate-200 max-w-xl font-light leading-relaxed">Vanguard Fencing Werribee. <br />Specialising in <span className="text-primary font-bold uppercase tracking-tight">colorbond fencing melbourne</span>, glass pool, and timber solutions.</p>
          <div className="flex gap-4 pt-4">
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-lg text-white uppercase tracking-widest bg-primary hover:bg-primary/90 rounded-2xl transition-all shadow-2xl">Get a Free Quote<ArrowRight className="w-5 h-5" /></button>
            <a href="tel:0477194480"><Button size="lg" variant="outline" className="h-14 px-8 border-white text-white hover:bg-white hover:text-slate-950 font-bold uppercase tracking-wider"><Phone className="mr-2 h-5 w-5" />0477 194 480</Button></a>
          </div>
        </div>
        <div className="w-full"><QuoteForm /></div>
      </div>
    </section>
  );
}
