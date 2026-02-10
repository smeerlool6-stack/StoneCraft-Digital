import { Button } from "@/components/ui/button";
import { Phone, Shield, Hammer, HardHat, CheckCircle2, ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";

export default function ColorbondFencing() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    service: "Colorbond Fencing",
    length: "10-20m",
    gate: "No"
  });

  const handleSmsQuote = () => {
    const message = `Hello Vanguard Fencing, I need a quote for: ${quoteData.service}, Length: ${quoteData.length}, Gate: ${quoteData.gate}. Name: ${quoteData.name}, Email: ${quoteData.email}`;
    window.location.href = `sms:0477194480?body=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img src={logo} alt="Vanguard Fencing" className="h-12 w-auto" />
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="font-heading font-bold uppercase tracking-wider text-slate-600 hover:text-primary transition-colors">Home</a>
            <a href="/#services" className="font-heading font-bold uppercase tracking-wider text-primary border-b-2 border-primary">Services</a>
            <a href="/#gallery" className="font-heading font-bold uppercase tracking-wider text-slate-600 hover:text-primary transition-colors">Gallery</a>
          </div>
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6 shadow-lg">
              <Phone className="mr-2 h-4 w-4" /> (03) 4059 9006
            </Button>
          </a>
        </div>
      </nav>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-colorbond-fence-1d.jpg" className="w-full h-full object-cover" alt="Colorbond Background" />
            <div className="absolute inset-0 bg-slate-950/60" />
          </div>
          <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-heading font-bold uppercase leading-tight tracking-tight">
                Colorbond Fencing. <br />
                <span className="text-white/80">Expert installers Werribee.</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
                BEAUTIFUL COLORBOND FENCES INSTALLED BY THE EXPERTS. <br />
                We’ll install your premium quality Colorbond fence in Werribee to secure your property.
              </p>
            </div>
            
            {/* Quote Form */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <h2 className="text-3xl font-heading font-bold mb-2 uppercase tracking-tighter text-white">Get An Instant Quote</h2>
              <p className="text-slate-300 mb-6">Call us on (03) 4059 9006 or fill out the form.</p>
              <div className="space-y-4">
                <input type="text" placeholder="Suburb (eg. Werribee)" className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none" />
                <input type="text" placeholder="First Name" value={quoteData.name} onChange={(e) => setQuoteData({...quoteData, name: e.target.value})} className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none" />
                <input type="text" placeholder="Phone Number" className="w-full h-12 px-4 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none" />
                <Button onClick={handleSmsQuote} className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest text-lg">Get Quote</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter">Why Choose Colorbond?</h2>
              <p className="text-muted-foreground text-xl max-w-3xl mx-auto italic">"One of the most trusted options for Australian homes."</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { title: "Strength & Durability", desc: "Designed to endure harsh weather, strong winds, and heavy rain.", icon: <Shield className="w-8 h-8" /> },
                { title: "Low Maintenance", desc: "No repainting, no staining, and no warping. Simply hose it down.", icon: <Hammer className="w-8 h-8" /> },
                { title: "Privacy & Security", desc: "No vertical gaps or footholds, providing maximum security for your home.", icon: <HardHat className="w-8 h-8" /> }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl transition-all">
                  <div className="text-primary mb-6">{item.icon}</div>
                  <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Colors Section */}
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-heading font-bold text-center mb-16 uppercase tracking-tighter">Our Available Colours</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {["Monument", "Woodland Grey", "Manor Red", "Paperbark", "Surfmist", "Ironstone", "Basalt", "Shale Grey"].map((color, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                  <div className="w-full aspect-square rounded-xl mb-4 shadow-inner" style={{backgroundColor: i === 0 ? "#2d3436" : i === 1 ? "#636e72" : i === 2 ? "#d63031" : "#dfe6e9"}} />
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-sm">{color}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
