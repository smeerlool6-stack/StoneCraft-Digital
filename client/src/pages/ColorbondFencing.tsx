import { Button } from "@/components/ui/button";
import { Phone, Star, Shield, HardHat, Hammer, CheckCircle2 } from "lucide-react";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";

export default function ColorbondFencing() {
  return (
    <div className="min-h-screen bg-white font-body">
      {/* Navbar Placeholder */}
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
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 uppercase tracking-tight">Colorbond Fencing</h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              Beautiful Colorbond Fences Installed By The Experts. We’ll install your premium quality Colorbond fence in Werribee to secure your property.
            </p>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-heading font-bold text-slate-900 uppercase">Your Trusted Colorbond Contractors</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                At Vanguard Fencing, we deliver custom Colorbond fencing solutions in Werribee built to withstand time, weather, and everyday life. 
                Using only genuine Colorbond steel, our fences are built to handle the varied Werribee climate.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "Strength & Durability", icon: <Shield /> },
                  { title: "Low Maintenance", icon: <Hammer /> },
                  { title: "Privacy & Security", icon: <HardHat /> },
                  { title: "Eco-Friendly", icon: <CheckCircle2 /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-primary">{item.icon}</div>
                    <span className="font-bold text-slate-800">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <img src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-colorbond-fence-1d.jpg" className="rounded-3xl shadow-2xl" alt="Colorbond" />
          </div>
        </section>
      </div>
    </div>
  );
}
