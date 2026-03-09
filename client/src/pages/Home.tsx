import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import emailjs from "@emailjs/browser";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Phone, Star, Shield, Hammer, HardHat, CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";

// Asset Imports
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";
import heroProject from "@assets/fence_before_after_optimized_1773032804136.webp";
import heroBackground from "@assets/Gemini_Generated_Image_hnqhgohnqhgohnqh_1767695998124_1773031862580.png";
import colorbondImg from "@assets/colorbond-fence-12-300x200-1_(1)_1773033001715.jpg";
import timberImg from "@assets/timber-fence-9-1024x682-1_(1)_1773033001716.jpg";
import aluminiumImg from "@assets/aluminium-fencing-9-300x200-1_(1)_1773033001716.jpg";
import glassImg from "@assets/semi-frameless-glass-1024x682-1_(1)_1773033006997.jpg";

export default function Home() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavTransparent, setIsNavTransparent] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Control transparency based on scroll position (at the top)
      if (currentScrollY < 50) {
        setIsNavTransparent(true);
      } else {
        setIsNavTransparent(false);
      }

      // Control visibility based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsNavVisible(false);
      } else {
        // Scrolling up
        setIsNavVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    details: "",
    service: "General Fencing Inquiry",
    timing: "",
    length: "10-20m",
    gate: "No"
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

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

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(quoteData.email)) {
      setFormErrors(["email"]);
      return;
    }

    // Phone validation (simple)
    if (quoteData.phone.length < 8) {
      setFormErrors(["phone"]);
      return;
    }

    setFormErrors([]);
    // Report Google Ads conversion
    if (typeof (window as any).gtag_report_conversion === 'function') {
      (window as any).gtag_report_conversion();
    }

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

  const [reviewForm, setReviewForm] = useState({
    name: "",
    rating: "5",
    message: ""
  });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const reviewFormRef = useRef<HTMLFormElement>(null);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewFormRef.current) {
      emailjs.sendForm(
        "service_kf7zabu",
        "template_lb4nmli",
        reviewFormRef.current,
        "Q85FtweagApcAOwt5"
      ).then(
        () => {
          setReviewSubmitted(true);
          setReviewForm({ name: "", rating: "5", message: "" });
        },
        (error) => {
          console.error("Review Error:", error);
          alert("Failed to submit review. Please try again.");
        }
      );
    }
  };

  const reviews = [
    { 
      name: "Guy R.", 
      location: "Sunbury, VIC",
      date: "20 Oct 2025",
      text: "IN 34 YEARS IN THIS INDUSTRY SELLING HOUSE/LAND PACKAGES IVE NEVER HAD BETTER SERVICE FROM A TRADESMAN !! IVE YOU NEED ANYTHING DONE GET BOB HE WAS SO BRILLIANT !!!" 
    },
    { 
      name: "Mick T.", 
      location: "Point Cook, VIC",
      date: "12 Dec 2025",
      text: "Spot on service from Bob and the boys. Needed an old wooden fence replaced with Colorbond and they smashed it out in no time. No dramas, no mess, and the fence looks top notch. Cheers guys!" 
    },
    { 
      name: "Sarah W.", 
      location: "Melton, VIC",
      date: "5 Jan 2026",
      text: "Hard to find reliable tradies these days but Bob is a legend. Professional, fair price, and actually shows up when he says he will. The quality of the fencing is brilliant. Highly recommend Vanguard for anyone in the West!" 
    },
    { 
      name: "Dave L.", 
      location: "Hoppers Crossing, VIC",
      date: "18 Dec 2025",
      text: "Absolute legends. Bob gave me a fair quote and the team got the job done faster than expected. Quality is 10/10. If you want a fence that actually stays up and looks the part, these are the blokes to call. Cheers!" 
    },
    { 
      name: "Chris P.", 
      location: "Tarneit, VIC",
      date: "2 Jan 2026",
      text: "Bob and his crew did a cracking job on our side fence. Even the neighbor was impressed with how tidy they kept the site. Professional service from start to finish. Hard to find good ones like this. Highly recommended." 
    },
    { 
      name: "Baz", 
      location: "Deer Park, VIC",
      date: "6 Jan 2026",
      text: "Top shelf workmanship. No mucking around, just straight to work and a brilliant finish. Best fencing mob in the west for sure. Stoked with the result, thanks again Bob!" 
    },
    { 
      name: "Sarah M.", 
      location: "Werribee, VIC",
      date: "12 Feb 2026",
      text: "⭐ ⭐ ⭐ ⭐ ⭐ - Great fencing service in Melbourne. Highly recommended. Ibrahim was professional and the quality of the Colorbond fence is top-notch." 
    },
    { 
      name: "John S.", 
      location: "Taylors Hill, VIC",
      date: "20 Nov 2025",
      text: "Very happy with our new Colorbond fence. Bob and the team were reliable, turned up when they said they would, and completed the job quickly. Workmanship is clean, tidy and exactly what we wanted. Highly recommend." 
    },
    { 
      name: "Archie", 
      location: "Werribee, VIC",
      date: "1 Sep 2025",
      text: "I recently hired Ibrahim (Vanguard Fencing) to build a timber fence at my property in Werribee, and I couldn’t be happier with the result. He delivered outstanding workmanship, was prompt with communication, and showed up exactly when promised—no delays, no fuss. His quote was very reasonable, and he maintained a friendly, professional attitude throughout the entire job." 
    },
    { 
      name: "Robert D.", 
      location: "Albanvale, VIC",
      date: "4 Oct 2025",
      text: "Connected with VANGUARD FENCING and would recommend them. Great service and reliable workmanship."
    }
  ];

  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Navigation Bar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 ${
          isNavVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isNavTransparent 
            ? "bg-transparent border-transparent" 
            : "bg-white/95 backdrop-blur-sm border-b border-slate-200"
        }`}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer bg-white p-1 rounded shadow-sm" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img 
              src={logo} 
              alt="Vanguard Fencing" 
              className="h-12 w-auto" 
              loading="lazy"
              width="200"
              height="48"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
              className={`font-heading font-bold uppercase tracking-wider transition-colors border-b-2 ${
                isNavTransparent ? "text-white border-white" : "text-slate-900 border-primary"
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("overview")} 
              className={`font-heading font-bold uppercase tracking-wider transition-colors ${
                isNavTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-primary"
              }`}
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection("gallery")} 
              className={`font-heading font-bold uppercase tracking-wider transition-colors ${
                isNavTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-primary"
              }`}
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection("reviews")} 
              className={`font-heading font-bold uppercase tracking-wider transition-colors ${
                isNavTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-primary"
              }`}
            >
              Reviews
            </button>
          </div>

          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-6 shadow-lg">
              <Phone className="mr-2 h-4 w-4" /> 0477 194 480
            </Button>
          </a>
        </div>
      </nav>
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] w-full overflow-hidden flex items-center pt-20">
        {/* Background Image with Overlay */}
            <img 
              src={heroBackground} 
              alt="Vanguard Fencing Hero Background" 
              className="absolute inset-0 z-0 w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/70 via-slate-950/50 to-slate-950/40" />

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
          {/* Left: Text Content */}
          <div className="text-left text-white space-y-6">
            <div className="inline-block px-4 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-primary-foreground text-sm font-bold tracking-widest uppercase mb-4">
              Expert Fencing Solutions
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight uppercase">
              Fencing Near Me <br />
              <span className="text-white text-4xl md:text-6xl italic">Werribee & Melbourne</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-xl font-light leading-relaxed">
              Vanguard Fencing Werribee. <br />
              Specialising in <span className="text-primary font-bold uppercase tracking-tight">colorbond fencing melbourne</span>, glass pool, and timber solutions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => scrollToSection("quote-generator")}
                className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
                data-testid="button-get-quote"
              >
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </button>
              <a 
                href="tel:0477194480" 
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-lg hover:bg-white/20 border border-white/30 transition-all flex items-center gap-2"
                data-testid="link-call-now"
              >
                <Phone className="w-5 h-5" />
                0477 194 480
              </a>
            </div>
            
            {/* Trust Elements */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl leading-none">7+ Years</p>
                  <p className="text-slate-400 text-sm uppercase tracking-wider">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <Star className="w-6 h-6 text-primary fill-primary" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl leading-none">100%</p>
                  <p className="text-slate-400 text-sm uppercase tracking-wider">Satisfaction</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-white font-bold text-xl leading-none">Free</p>
                  <p className="text-slate-400 text-sm uppercase tracking-wider">On-site Quotes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Floating Quote Form (Based on Screenshot) */}
          <div id="quote-generator" className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-700">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-white uppercase">Thank you!</h2>
                <p className="text-slate-300 text-lg">Your quote request has been generated. We will contact you soon.</p>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  variant="outline" 
                  className="mt-6 text-white border-white/20 hover:bg-white/10"
                >
                  Send Another Request
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-heading font-bold text-white mb-2 uppercase tracking-tighter">Get An Instant Quote Today</h2>
                <p className="text-slate-300 mb-8">Call us on 0477 194 480 or fill out the form.</p>
                
                <form id="contact-form" ref={formRef} onSubmit={handleSmsQuote} className="space-y-4">
                  <input
                    type="text"
                    name="suburb"
                    required
                    placeholder="Suburb (eg. Werribee)"
                    value={quoteData.suburb}
                    onChange={(e) => setQuoteData({ ...quoteData, suburb: e.target.value })}
                    className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("suburb") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:border-primary focus:outline-none`}
                  />
                  {formErrors.includes("suburb") && <p className="text-red-500 text-xs mt-1">Please enter your suburb</p>}
                  
                  <select 
                    name="timing"
                    required
                    value={quoteData.timing}
                    onChange={(e) => setQuoteData({ ...quoteData, timing: e.target.value })}
                    className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("timing") ? "border-red-500" : "border-white/20"} text-white focus:border-primary focus:outline-none appearance-none cursor-pointer`}
                  >
                    <option value="" disabled className="bg-slate-900">When do you want the job done?</option>
                    <option value="flexible" className="bg-slate-900">I'm flexible</option>
                    <option value="4weeks" className="bg-slate-900">Within 4 weeks</option>
                    <option value="asap" className="bg-slate-900">ASAP</option>
                  </select>
                  {formErrors.includes("timing") && <p className="text-red-500 text-xs mt-1">Please select your timing</p>}

                  <textarea 
                    name="details"
                    required
                    placeholder="Details of what you need done. Eg. Hi, Require quote for timber / colorbond / aluminium / glass pool fence for home / business" 
                    value={quoteData.details}
                    onChange={(e) => setQuoteData({ ...quoteData, details: e.target.value })}
                    className={`w-full h-24 px-4 py-2 rounded-lg bg-white/5 border ${formErrors.includes("details") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:border-primary focus:outline-none resize-none`}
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
                        onChange={(e) => setQuoteData({ ...quoteData, name: e.target.value })}
                        className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("name") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:border-primary focus:outline-none`}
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
                        onChange={(e) => setQuoteData({ ...quoteData, phone: e.target.value })}
                        className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("phone") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:border-primary focus:outline-none`}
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
                    onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })}
                    className={`w-full h-12 px-4 rounded-lg bg-white/5 border ${formErrors.includes("email") ? "border-red-500" : "border-white/20"} text-white placeholder:text-white/40 focus:border-primary focus:outline-none`}
                  />
                  {formErrors.includes("email") && <p className="text-red-500 text-xs mt-1">Please enter your email</p>}

                  <Button 
                    type="submit"
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest text-lg"
                  >
                    Get Quote
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. SERVICES GRID (Based on Image provided) */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter">Types of Fencing We Offer</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">Residential and Commercial solutions built to withstand the Melbourne climate.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              { 
                title: "Colorbond Fencing", 
                img: colorbondImg,
                desc: "One of the most trusted options for Australian homes. Strong, stylish, and fire-resistant.",
                link: "/colorbond-fencing"
              },
              { 
                title: "Pool Fencing", 
                img: glassImg,
                desc: "Standard and frameless glass pool fencing meeting strict Victorian safety regulations.",
                link: "/glass-pool-fencing"
              },
              { 
                title: "Aluminium Slat Fencing", 
                img: aluminiumImg,
                desc: "Modern look with minimal maintenance. Resistant to rust and corrosion.",
                link: "/aluminium-fencing"
              },
              { 
                title: "Timber Fencing", 
                img: timberImg,
                desc: "Classic charm and privacy using premium hardwood materials built to last.",
                link: "/timber-fencing"
              }
            ].map((service, index) => (
              <Link key={index} href={service.link}>
                <div className="relative group overflow-hidden rounded-3xl h-[300px] md:h-[400px] cursor-pointer shadow-xl">
                  <img 
                    src={service.img} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={service.title} 
                    loading="lazy"
                    width="400"
                    height="300"
                  />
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

      {/* 3. WHY CHOOSE US (Content from link) */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 tracking-tighter uppercase leading-tight">
                Your Trusted Fencing <br />
                <span className="text-primary">Contractors in Werribee</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                At Vanguard Fencing, we deliver custom fencing solutions built to withstand time, weather, and everyday life. With over 7 years of expertise, we've mastered the art of blending security, privacy, and contemporary design.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "7+ Years Experience", icon: <HardHat className="w-6 h-6" /> },
                  { title: "Fast Installation", icon: <Hammer className="w-6 h-6" /> },
                  { title: "Affordable Pricing", icon: <CheckCircle2 className="w-6 h-6" /> },
                  { title: "Locally Owned", icon: <Shield className="w-6 h-6" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="text-primary">{item.icon}</div>
                    <span className="font-bold text-slate-800">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative w-full">
              <img 
                src={heroProject} 
                className="rounded-3xl shadow-2xl border-8 border-white object-cover w-full h-auto max-w-full" 
                alt="Vanguard Fencing Before and After Installation" 
                loading="lazy"
                width="600"
                height="400"
                decoding="async"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 600px"
              />
              <div className="absolute -bottom-8 -left-8 bg-primary p-8 rounded-2xl shadow-xl text-white">
                <p className="text-4xl font-black mb-1">100%</p>
                <p className="uppercase tracking-widest font-bold text-xs opacity-80">Local Quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. AREAS WE SERVICE */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 uppercase tracking-tighter">Areas We Service</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">Vanguard Fencing provides professional fence installation services across Melbourne's Western suburbs.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                { location: "Werribee", description: "Our home base serving Werribee and surrounding suburbs with expert fencing solutions." },
                { location: "Tarneit", description: "Professional fence installation for residential and commercial properties in Tarneit." },
                { location: "Point Cook", description: "Quality fencing services including Colorbond, timber, and pool fencing in Point Cook." },
                { location: "Hoppers Crossing", description: "Fast and reliable fence installation and repairs for Hoppers Crossing properties." },
                { location: "Truganina", description: "Expert fencing contractors serving Truganina with premium materials and workmanship." },
                { location: "Melbourne", description: "Comprehensive fencing services across Melbourne's western region with 7+ years experience." }
              ].map((area, index) => (
                <div key={index} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-heading font-bold text-slate-900 uppercase tracking-tight mb-2">{area.location}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{area.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <p className="text-slate-700 leading-relaxed text-center">
                No matter where you are in Melbourne's western suburbs, <span className="font-bold">Vanguard Fencing</span> is ready to deliver exceptional fencing services. Whether you need <span className="font-semibold">Colorbond fencing, timber fencing, glass pool fencing,</span> or <span className="font-semibold">aluminium slat fencing</span>, our experienced team has the expertise to complete your project on time and within budget. <span className="font-bold">Contact us today for a free on-site quote!</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION (Content from link) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-heading font-bold text-center mb-16 uppercase tracking-tighter">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "How long does it take to install a fence?", a: "Most fence installations take 2–5 days, but this depends on fence type, ground conditions, and weather. We’ll provide a customised timeline when we quote you." },
              { q: "Do I need council approval for a new fence?", a: "In many cases, no. But you may need approval if your fence is over 2m high, is on a corner block, or falls within a heritage area." },
              { q: "What is the average cost of a new fence?", a: "Typical fencing costs range from $100 to $180/m, depending on the material, height and design. Vanguard Fencing offers fixed-price quotes so there are no hidden fees." }
            ].map((faq, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 hover:border-primary/20 transition-colors bg-slate-50/50">
                <h4 className="text-xl font-bold mb-4 text-slate-900">{faq.q}</h4>
                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 4. REVIEWS */}
      <section id="reviews" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-slate-900 uppercase tracking-tighter text-center">Customer Reviews</h2>
            <div className="flex justify-center gap-1 text-[#FFD700] mb-2">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <Star key={i} className="fill-current w-6 h-6" />
              ))}
            </div>
            <p className="text-muted-foreground text-xl">See what our customers say about our fencing services.</p>
          </div>

          {/* Leave a Review Form */}
          <div className="max-w-2xl mx-auto mb-20 bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-heading font-bold mb-6 uppercase text-slate-900 tracking-tight">Leave a Review</h3>
            {reviewSubmitted ? (
              <div className="text-center py-8 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-slate-900 font-bold text-xl mb-2">Review Received!</p>
                <p className="text-slate-600 mb-6">Thank you for your feedback. We will review and post it to the website soon.</p>
                <Button 
                  onClick={() => setReviewSubmitted(false)} 
                  variant="outline" 
                  className="font-bold uppercase tracking-wider"
                >
                  Write Another
                </Button>
              </div>
            ) : (
              <form ref={reviewFormRef} onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Rating</label>
                    <select
                      name="rating"
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Great)</option>
                      <option value="3">3 Stars (Good)</option>
                      <option value="2">2 Stars (Fair)</option>
                      <option value="1">1 Star (Poor)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Your Message</label>
                  <textarea
                    name="details" // Mapping to 'details' for EmailJS template
                    required
                    placeholder="Share your experience with us..."
                    value={reviewForm.message}
                    onChange={(e) => setReviewForm({ ...reviewForm, message: e.target.value })}
                    className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all bg-white"
                  />
                </div>
                <Button type="submit" className="w-full h-14 bg-slate-950 text-white hover:bg-primary font-bold uppercase tracking-widest transition-all shadow-lg">
                  Submit Review
                </Button>
                <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest mt-4 italic">Reviews are moderated before appearing on the site</p>
              </form>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto transition-all duration-500">
            {displayedReviews.map((review, index) => (
              <Card key={index} className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden mt-6 min-h-[320px]">
                <CardContent className="pt-8 pb-8 px-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold text-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-lg leading-none uppercase tracking-tight">{review.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{review.location} • {review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-[#FFD700] mb-4">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star key={i} className="fill-current w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-base text-slate-600 mb-6 leading-relaxed line-clamp-6 italic font-light">"{review.text}"</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-widest border-t border-slate-50 pt-4">
                    <CheckCircle2 className="w-3 h-3" /> Verified Project
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="group font-bold uppercase tracking-wider h-14 px-10 border-slate-200 hover:bg-slate-50 transition-all"
            >
              {showAllReviews ? "Show Less" : "See More Reviews"}
              <ChevronDown className={`ml-2 h-5 w-5 transition-transform duration-300 ${showAllReviews ? "rotate-180" : ""}`} />
            </Button>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-slate-950 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          
          <div className="max-w-md mx-auto mb-12">
            <a href="tel:0477194480">
              <Button 
                size="lg" 
                className="w-full h-20 text-2xl font-black uppercase tracking-widest bg-white hover:bg-primary hover:text-white text-slate-950 transition-all shadow-2xl group mb-4"
              >
                <Phone className="mr-3 h-8 w-8 group-hover:scale-110 transition-transform" /> 
                0477 194 480
              </Button>
            </a>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Werribee's Leading Fencing Team</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-t border-white/10 pt-12 text-slate-400">
            <p className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> 0477 194 480
            </p>
            <p>VanguardFencing.com.au</p>
            <p>Serving the Local Area</p>
          </div>
          
          <div className="mt-8 text-slate-600 text-sm">
            &copy; 2024 Vanguard Fencing. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}