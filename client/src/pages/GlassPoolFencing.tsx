import { Button } from "@/components/ui/button";
import { Phone, Star, Shield, Eye, Droplets, Wind } from "lucide-react";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";

export default function GlassPoolFencing() {
  return (
    <div className="min-h-screen bg-white font-body">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img src={logo} alt="Vanguard Fencing" className="h-12 w-auto" />
          </a>
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6">
              <Phone className="mr-2 h-4 w-4" /> 0477 194 480
            </Button>
          </a>
        </div>
      </nav>

      <div className="pt-20">
        <section className="relative py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 uppercase tracking-tight">Glass Pool Fencing</h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              Swimming Pool Glass Fencing Installed By The Experts. Turn your backyard into a breathtaking escape with our expert glass pool fencing installation.
            </p>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-heading font-bold text-slate-900 uppercase">Premium Materials, Expertly Installed</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                We specialise in high-quality, budget-friendly glass pool fencing in Werribee, tailored to both homes and businesses. 
                All our glass fencing solutions meet Australian safety regulations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "Unobstructed Views", icon: <Eye /> },
                  { title: "Modern Design", icon: <Star /> },
                  { title: "Weather Resistant", icon: <Wind /> },
                  { title: "Low Maintenance", icon: <Droplets /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-primary">{item.icon}</div>
                    <span className="font-bold text-slate-800">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <img src="https://profencingwerribee.com.au/wp-content/uploads/2025/10/glass-pool-fencing-4-1024x682-1.jpg" className="rounded-3xl shadow-2xl" alt="Glass Pool" />
          </div>
        </section>
      </div>
    </div>
  );
}
