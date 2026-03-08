import { Button } from "@/components/ui/button";
import { Phone, Shield, Hammer, HardHat, CheckCircle2, ChevronDown, Star } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";

export default function ColorbondFencing() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    details: "",
    service: "Colorbond Fencing",
    timing: ""
  });
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Defer EmailJS initialization until user interaction
    const initEmailJS = () => {
      emailjs.init("Q85FtweagApcAOwt5");
    };
    
    // Initialize on first interaction
    document.addEventListener('focusin', initEmailJS, { once: true });
    
    return () => document.removeEventListener('focusin', initEmailJS);
  }, []);

  const handleSmsQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = [];
    if (!quoteData.suburb) errors.push("suburb");
    if (!quoteData.timing) errors.push("timing");
    if (!quoteData.details) errors.push("details");
    if (!quoteData.name) errors.push("name");
    if (!quoteData.phone) errors.push("phone");
    if (!quoteData.email) errors.push("email");

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(quoteData.email)) {
      setFormErrors(["email"]);
      return;
    }

    setFormErrors([]);
    
    if (formRef.current) {
      emailjs.sendForm(
        "service_kf7zabu",
        "template_lb4nmli",
        formRef.current,
        "Q85FtweagApcAOwt5"
      ).then(
        () => {
          setIsSubmitted(true);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Failed to send the quote request. Please try calling us instead.");
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <img 
              src={logo} 
              alt="Vanguard Fencing" 
              className="h-12 w-auto" 
              loading="lazy"
              width="200"
              height="48"
            />
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="font-heading font-bold uppercase tracking-wider text-slate-600 hover:text-primary transition-colors">Home</a>
            <a href="/#services" className="font-heading font-bold uppercase tracking-wider text-primary border-b-2 border-primary">Services</a>
            <a href="/#gallery" className="font-heading font-bold uppercase tracking-wider text-slate-600 hover:text-primary transition-colors">Gallery</a>
          </div>
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6 shadow-lg">
              <Phone className="mr-2 h-4 w-4" /> 0477 194 480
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
              <p className="text-xl text-slate-300 max-w-xl leading-relaxed font-bold uppercase">
                Beautiful Colorbond Fences Installed By The Experts
              </p>
              <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
                We’ll install your premium quality Colorbond fence in Werribee to secure your property. Protect your home or business with a fence that combines durability and privacy. Contact us for a free quote today.
              </p>
            </div>
            
            {/* Quote Form */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">THANK YOU!</h3>
                  <p className="text-slate-300">Your request has been generated. We'll be in touch soon.</p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-6 text-white border-white/20 hover:bg-white/10">Send Another</Button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-heading font-bold mb-2 uppercase tracking-tighter text-white">Get An Instant Quote Today</h2>
                  <p className="text-slate-300 mb-6">Call us on 0477 194 480 or fill out the form.</p>
                <form id="contact-form" ref={formRef} onSubmit={handleSmsQuote} className="space-y-4">
                    <input 
                      type="text" 
                      name="suburb"
                      required
                      placeholder="Suburb (eg. Werribee)" 
                      value={quoteData.suburb}
                      onChange={(e) => setQuoteData({...quoteData, suburb: e.target.value})}
                      className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("suburb") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:outline-none`} 
                    />
                    {formErrors.includes("suburb") && <p className="text-red-500 text-xs mt-1">Please enter your suburb</p>}
                    
                    <select 
                      name="timing"
                      required
                      value={quoteData.timing}
                      onChange={(e) => setQuoteData({...quoteData, timing: e.target.value})}
                      className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("timing") ? "border-red-500" : "border-white/20"} text-white/60 focus:outline-none appearance-none`}
                    >
                      <option value="" disabled>When do you want the job done?</option>
                      <option value="flexible">I'm flexible</option>
                      <option value="4weeks">Within 4 weeks</option>
                      <option value="asap">ASAP</option>
                    </select>
                    {formErrors.includes("timing") && <p className="text-red-500 text-xs mt-1">Please select your timing</p>}

                    <textarea 
                      name="details"
                      required
                      placeholder="Details of what you need done. Eg. Hi, Require quote for timber / colorbond / aluminium / glass pool fence for home / business" 
                      value={quoteData.details}
                      onChange={(e) => setQuoteData({...quoteData, details: e.target.value})}
                      className={`w-full h-24 px-4 py-2 rounded-lg bg-white/5 border ${formErrors.includes("details") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:outline-none resize-none`}
                    />
                    {formErrors.includes("details") && <p className="text-red-500 text-xs mt-1">Please enter job details</p>}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <input 
                          type="text" 
                          name="name"
                          required
                          placeholder="First Name" 
                          value={quoteData.name} 
                          onChange={(e) => setQuoteData({...quoteData, name: e.target.value})} 
                          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("name") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:outline-none`} 
                        />
                        {formErrors.includes("name") && <p className="text-red-500 text-xs mt-1">Please enter your name</p>}
                      </div>
                      <div>
                        <input 
                          type="tel" 
                          name="phone"
                          required
                          placeholder="Your Phone Number" 
                          value={quoteData.phone}
                          onChange={(e) => setQuoteData({...quoteData, phone: e.target.value})}
                          className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("phone") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:outline-none`} 
                        />
                        {formErrors.includes("phone") && <p className="text-red-500 text-xs mt-1">Please enter your phone number</p>}
                      </div>
                    </div>
                    
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="Email (name@gmail.com)" 
                      value={quoteData.email}
                      onChange={(e) => setQuoteData({...quoteData, email: e.target.value})}
                      className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("email") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:outline-none`} 
                    />
                    {formErrors.includes("email") && <p className="text-red-500 text-xs mt-1">Please enter your email</p>}
                    
                    <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest text-lg">Get Quote</Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <p className="text-primary font-bold uppercase tracking-widest mb-4">Servicing Werribee And Nearby Areas</p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter mb-8">Your Trusted Colorbond Fencing Contractors in Werribee</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-left items-center">
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 leading-relaxed">
                    At Vanguard Fencing, we deliver custom Colorbond fencing solutions in Werribee built to withstand time, weather, and everyday life.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    With over 10 years of industry expertise, we’ve mastered the art of blending security, privacy, and contemporary design. Using only genuine Colorbond steel, our fences are built to handle the varied Werribee (and Melbourne) climate, ensuring unmatched strength and aesthetic appeal.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Whether for residential or commercial properties, we bring precision, quality, and a commitment to excellence in every fence we install. Call us today at 0477 194 480 for a free quote or fill out our form.
                  </p>
                  <div className="pt-4">
                    <a href="tel:0477194480">
                      <Button size="lg" className="h-16 px-10 text-xl font-bold uppercase bg-primary text-white">
                        <Phone className="mr-3 h-6 w-6" /> 0477 194 480
                      </Button>
                    </a>
                  </div>
                </div>
          <img 
            src="https://profencingwerribee.com.au/wp-content/uploads/2023/12/fencing-werribee-colorbond.jpg" 
            alt="Colorbond fence installation Melbourne"
            className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
          />
              </div>
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-4xl font-heading font-bold text-center mb-16 uppercase tracking-tighter">Where Can Colorbond Fencing Be Used?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Residential Properties", desc: "Ideal for backyards, front yards, and side fences to enhance privacy and security." },
                { title: "Commercial & Industrial", desc: "Provides a strong, secure boundary for warehouses, factories, and office buildings." },
                { title: "Schools & Childcare", desc: "Ensures safety and privacy for students and staff." },
                { title: "Retail & Shopping Centres", desc: "Adds security and a professional appearance to commercial premises." },
                { title: "Pool Fencing", desc: "Meets safety regulations while maintaining aesthetic appeal and durability." },
                { title: "Rural & Agricultural", desc: "A great alternative to traditional fencing for farm boundaries." }
              ].map((app, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <h4 className="text-xl font-bold mb-4 text-slate-900">{app.title}</h4>
                  <p className="text-slate-600">{app.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Colors Section */}
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-heading font-bold text-center mb-16 uppercase tracking-tighter">Choose Your Colorbond Fencing Colours</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                { name: "Manor Red", hex: "#7b2c2b", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/manor-red.jpg" },
                { name: "Woodland Grey", hex: "#4b4d4a", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/woodland-grey.jpg" },
                { name: "Monument", hex: "#2d3436", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/monument.jpg" },
                { name: "Paperbark", hex: "#c9b496", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/paperbark.jpg" },
                { name: "Surfmist", hex: "#dcdde1", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/surfmist.jpg" },
                { name: "Domain", hex: "#e5dcc5", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/domain.jpg" },
                { name: "Ironstone", hex: "#454d59", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/ironstone.jpg" },
                { name: "Basalt", hex: "#717477", img: "https://profencingwerribee.com.au/wp-content/uploads/2025/10/basalt.jpg" }
              ].map((color, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-full aspect-video relative overflow-hidden">
                    <img src={color.img} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={color.name} />
                  </div>
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full mx-auto mb-3 shadow-inner border border-slate-200" style={{ backgroundColor: color.hex }} />
                    <span className="font-bold text-slate-800 uppercase tracking-wider text-sm">{color.name}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <p className="text-xl text-slate-600 mb-8">Looking for more fencing colours? Contact us today!</p>
              <a href="tel:0477194480">
                <Button size="lg" variant="outline" className="h-14 px-10 border-2 border-primary text-primary font-bold uppercase hover:bg-primary hover:text-white">
                  Get in Touch
                </Button>
              </a>
            </div>

            {/* Visual Grid of Colorbond Projects */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-6xl mx-auto">
              {[
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/colorbond-fence-7-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/woodland-grey-1-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/monument-grey-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/paperbark-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/surfmist-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/domain-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/ironstone-blue-1024x682-1.jpg",
                "https://profencingwerribee.com.au/wp-content/uploads/2025/10/colorbond-fence-4-1024x682-1.jpg"
              ].map((img, i) => (
                <div key={i} className="aspect-video rounded-2xl overflow-hidden shadow-md">
                  <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform" alt={`Colorbond Style ${i}`} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
