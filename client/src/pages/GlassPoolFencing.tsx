import { Button } from "@/components/ui/button";
import { Phone, Shield, Eye, Star, CheckCircle2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";
import glassImage from "@assets/Gemini_Generated_Image_hnqhgohnqhgohnqh_1767695998124_optimiz_1773032671353.webp";

export default function GlassPoolFencing() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    details: "",
    service: "Glass Pool Fencing",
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
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6 shadow-lg">
              <Phone className="mr-2 h-4 w-4" /> 0477 194 480
            </Button>
          </a>
        </div>
      </nav>

      <div className="pt-20">
        <section className="relative py-24 bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img src={glassImage} className="w-full h-full object-cover" alt="Glass Pool Background" loading="lazy" width="800" height="400" decoding="async" />
            <div className="absolute inset-0 bg-slate-950/60" />
          </div>
          <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-heading font-bold uppercase leading-tight tracking-tight">
                Glass Pool <br />
                <span className="text-white/80">Fencing Werribee.</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
                SWIMMING POOL GLASS FENCING INSTALLED BY THE EXPERTS. <br />
                Turn your backyard into a breathtaking escape with our expert frameless and semi-frameless solutions.
              </p>
            </div>
            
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
                      className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("suburb") ? "border-red-500" : "border-white/20"} text-white focus:outline-none`} 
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

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h2 className="text-4xl font-heading font-bold text-slate-900 uppercase mb-8">Premium Materials, Expertly Installed</h2>
                <div className="space-y-6">
                  {[
                    { title: "Unobstructed Views", desc: "Seamless, crystal-clear views of your pool area.", icon: <Eye /> },
                    { title: "Modern Elegance", desc: "Adds a contemporary, high-end look to any property.", icon: <Star /> },
                    { title: "Safety First", desc: "Complies with all Victorian safety regulations.", icon: <Shield /> }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <div className="bg-primary/10 p-3 rounded-xl text-primary">{item.icon}</div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                        <p className="text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img src={glassImage} className="rounded-3xl shadow-2xl max-w-full h-auto" alt="Glass pool fencing installation Melbourne" loading="lazy" width="600" height="400" decoding="async" />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle2 />
                  </div>
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-sm">Certified Installer</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
