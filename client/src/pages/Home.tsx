import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Phone, Star, Quote, Shield, Hammer, HardHat, Fence, CheckCircle2, ChevronDown } from "lucide-react";

// Asset Imports
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";
import project1 from "@assets/project_before.png";
import project2 from "@assets/project_after.png";
import heroNew from "@assets/Gemini_Generated_Image_hnqhgohnqhgohnqh_1767695998124.png";
import heroV2 from "@assets/Gemini_Generated_Image_87teez87teez87te_1770288051014.png";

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
    service: "Colorbond Fencing",
    length: "10-20m",
    gate: "No"
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSmsQuote = () => {
    // Report Google Ads conversion
    if (typeof (window as any).gtag_report_conversion === 'function') {
      (window as any).gtag_report_conversion();
    }
    const message = `Hello Vanguard Fencing, I need a quote for: ${quoteData.service}, Length: ${quoteData.length}, Gate: ${quoteData.gate}. Name: ${quoteData.name}, Email: ${quoteData.email}`;
    window.location.href = `sms:0477194480?body=${encodeURIComponent(message)}`;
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
            <img src={logo} alt="Vanguard Fencing" className="h-12 w-auto" />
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
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ backgroundImage: `url(${heroV2})` }}
        >
          <div className="absolute inset-0 bg-slate-950/70" /> {/* Dark Navy Overlay */}
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 tracking-tight leading-tight">
            Colorbond Fencing. <br />
            <span className="text-white">Expert fence installers Werribee.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            BEAUTIFUL COLORBOND FENCES INSTALLED BY THE EXPERTS. <br />
            We’ll install your premium quality Colorbond fence in Werribee to secure your property.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:0477194480" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg font-bold uppercase tracking-wider bg-white hover:bg-slate-100 text-slate-950 border-2 border-transparent w-full"
              >
                <Phone className="mr-2 h-5 w-5" /> Call Us Now
              </Button>
            </a>

            <Button 
              size="lg" 
              onClick={() => scrollToSection("quote-generator")}
              className="h-14 px-8 text-lg font-bold uppercase tracking-wider bg-primary hover:bg-primary/90 text-white border-2 border-transparent w-full shadow-lg"
            >
              FREE QUOTE
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection("reviews")}
              className="h-14 px-8 text-lg font-bold uppercase tracking-wider text-white border-2 border-white/50 hover:bg-white/10 hover:text-white hover:border-white bg-transparent w-full sm:w-auto"
            >
              WHAT THE MATES SAY
            </Button>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section id="overview" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <Fence className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Quick & Reliable</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We’re committed to delivering every fencing project on time, with clear and honest communication throughout the process.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <Shield className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Competitive Pricing</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We offer competitive and affordable fencing solutions with various options to suit any budget in Werribee.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <HardHat className="h-8 w-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Local Expertise</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We understand the unique needs of Werribee homes and businesses, using materials built for Melbourne's conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RECENT PROJECTS (Gallery) */}
      <section id="gallery" className="py-20 bg-slate-50 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-slate-900 uppercase tracking-tighter">RECENT PROJECTS</h2>
            <div className="h-1 w-24 bg-slate-900 mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            {/* Colorbond Fencing */}
            <div className="relative group overflow-hidden h-[300px] md:h-[400px]">
              <img 
                src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-colorbond-fence-1a.jpg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Colorbond Fencing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-6 h-6 text-white fill-white" />
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider">Colorbond Fencing</h3>
                </div>
              </div>
            </div>

            {/* Pool Fencing */}
            <div className="relative group overflow-hidden h-[300px] md:h-[400px]">
              <img 
                src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-Glass-frameless-Pool-Fence-1a.jpg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Pool Fencing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-6 h-6 text-white fill-white" />
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider">Pool Fencing</h3>
                </div>
              </div>
            </div>

            {/* Aluminium Slat Fencing */}
            <div className="relative group overflow-hidden h-[300px] md:h-[400px]">
              <img 
                src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-aluminium-pool-fencing-1a.jpg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Aluminium Slat Fencing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-6 h-6 text-white fill-white" />
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider">Aluminium Slat Fencing</h3>
                </div>
              </div>
            </div>

            {/* Timber Fencing */}
            <div className="relative group overflow-hidden h-[300px] md:h-[400px]">
              <img 
                src="https://profencingwerribee.com.au/wp-content/uploads/2025/11/werribee-timber-fencing-1b.jpg" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Timber Fencing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-6 h-6 text-white fill-white" />
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider">Timber Fencing</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: SMART QUOTE GENERATOR */}
      <section id="quote-generator" className="py-20 md:py-32 bg-slate-950 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4 tracking-tighter uppercase">GET YOUR INSTANT QUOTE</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Select your requirements below and send them directly to our team via SMS for a fast estimate.</p>
          </div>

          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 gap-12">

              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-widest text-primary">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={quoteData.name}
                    onChange={(e) => setQuoteData({ ...quoteData, name: e.target.value })}
                    className="w-full h-14 px-6 rounded-xl font-medium bg-white/5 border-2 border-white/10 text-white placeholder:text-white/40 focus:border-primary focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-widest text-primary">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={quoteData.email}
                    onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })}
                    className="w-full h-14 px-6 rounded-xl font-medium bg-white/5 border-2 border-white/10 text-white placeholder:text-white/40 focus:border-primary focus:outline-none transition-all"
                  />
                </div>
              </div>
              
              {/* Step 1: Service Type */}
              <div className="space-y-6">
                <label className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs">01</span>
                  Service Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Colorbond Fencing", "Privacy Screens", "Pool Fencing", "Gates & Automation"].map((service) => (
                    <button
                      key={service}
                      onClick={() => setQuoteData({ ...quoteData, service })}
                      className={`h-16 px-6 rounded-xl font-bold text-left transition-all border-2 ${
                        quoteData.service === service 
                        ? "bg-primary border-primary text-white shadow-[0_0_20px_rgba(var(--primary),0.3)]" 
                        : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Distance */}
              <div className="space-y-6">
                <label className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs">02</span>
                  Total Length (Approx)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {["0-5m", "5-10m", "10-20m", "20-30m", "30m+"].map((len) => (
                    <button
                      key={len}
                      onClick={() => setQuoteData({ ...quoteData, length: len })}
                      className={`h-14 rounded-xl font-bold transition-all border-2 ${
                        quoteData.length === len 
                        ? "bg-primary border-primary text-white" 
                        : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-12">
                {/* Step 3: Gate */}
                <div className="space-y-6">
                  <label className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs">03</span>
                    Include Gate?
                  </label>
                  <div className="flex gap-4">
                    {["Yes", "No"].map((choice) => (
                      <button
                        key={choice}
                        onClick={() => setQuoteData({ ...quoteData, gate: choice })}
                        className={`flex-1 h-14 rounded-xl font-bold transition-all border-2 ${
                          quoteData.gate === choice 
                          ? "bg-primary border-primary text-white" 
                          : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SMS Action */}
              <div className="pt-8 border-t border-white/10">
                <Button 
                  onClick={handleSmsQuote}
                  size="lg" 
                  className="w-full h-20 text-xl font-black uppercase tracking-widest bg-white hover:bg-primary hover:text-white text-slate-950 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] group"
                >
                  <Phone className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" /> 
                  Send via SMS
                </Button>
                <p className="text-center text-slate-500 mt-6 text-sm font-medium">Clicking will open your native SMS app with your selections pre-filled.</p>
              </div>

            </div>
          </div>
        </div>
        
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none opacity-20" />
      </section>

      {/* 4. REVIEWS */}
      <section id="reviews" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-slate-900">CLIENT REVIEWS</h2>
            <div className="flex justify-center gap-1 text-slate-900 mb-2">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <Star key={i} className="fill-current w-6 h-6" />
              ))}
            </div>
            <p className="text-muted-foreground">Trusted fencing specialists</p>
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
                      <h4 className="font-heading font-bold text-lg leading-none">{review.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{review.location} • {review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-yellow-500 mb-4">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star key={i} className="fill-current w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-base text-slate-600 mb-4 leading-relaxed line-clamp-6 italic">"{review.text}"</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-green-600 uppercase tracking-tighter">
                    <CheckCircle2 className="w-4 h-4" /> Verified Customer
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
            <Button 
              size="lg" 
              onClick={() => scrollToSection("quote-generator")}
              className="w-full bg-white hover:bg-slate-100 text-slate-950 font-bold h-16 px-10 text-xl uppercase tracking-wider shadow-xl"
            >
              Get a Free Quote
            </Button>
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