import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import emailjs from "@emailjs/browser";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Star, Shield, Hammer, HardHat, CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import QuoteForm from "@/components/QuoteForm";

// Asset Imports
import logo from "@assets/WhatsApp_Image_2026-01-06_at_9.42.29_PM_1767696165394.jpeg";
import heroProject from "@assets/fence_before_after_optimized_1773033193710.webp";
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
      if (currentScrollY < 50) {
        setIsNavTransparent(true);
      } else {
        setIsNavTransparent(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsNavVisible(false);
      } else {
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
    const initEmailJS = () => {
      emailjs.init("Q85FtweagApcAOwt5");
    };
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(quoteData.email)) {
      setFormErrors(["email"]);
      return;
    }

    if (quoteData.phone.length < 8) {
      setFormErrors(["phone"]);
      return;
    }

    setFormErrors([]);
    if (typeof (window as any).gtag_report_conversion === 'function') {
      (window as any).gtag_report_conversion();
    }

    if (formRef.current) {
      emailjs.sendForm("service_kf7zabu", "template_lb4nmli", formRef.current, "Q85FtweagApcAOwt5").then(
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

  const [reviewForm, setReviewForm] = useState({ name: "", rating: "5", message: "" });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const reviewFormRef = useRef<HTMLFormElement>(null);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewFormRef.current) {
      emailjs.sendForm("service_kf7zabu", "template_lb4nmli", reviewFormRef.current, "Q85FtweagApcAOwt5").then(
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
    { name: "Guy R.", location: "Sunbury, VIC", date: "20 Oct 2025", text: "IN 34 YEARS IN THIS INDUSTRY SELLING HOUSE/LAND PACKAGES IVE NEVER HAD BETTER SERVICE FROM A TRADESMAN !! IVE YOU NEED ANYTHING DONE GET BOB HE WAS SO BRILLIANT !!!", rating: 5 },
    { name: "Mick T.", location: "Point Cook, VIC", date: "12 Dec 2025", text: "Spot on service from Bob and the boys. Needed an old wooden fence replaced with Colorbond and they smashed it out in no time. No dramas, no mess, and the fence looks top notch. Cheers guys!", rating: 5 },
    { name: "Sarah W.", location: "Melton, VIC", date: "5 Jan 2026", text: "Hard to find reliable tradies these days but Bob is a legend. Professional, fair price, and actually shows up when he says he will. The quality of the fencing is brilliant. Highly recommend Vanguard for anyone in the West!", rating: 5 },
    { name: "Dave L.", location: "Hoppers Crossing, VIC", date: "18 Dec 2025", text: "Absolute legends. Bob gave me a fair quote and the team got the job done faster than expected. Quality is 10/10. If you want a fence that actually stays up and looks the part, these are the blokes to call. Cheers!", rating: 5 },
    { name: "Chris P.", location: "Tarneit, VIC", date: "2 Jan 2026", text: "Bob and his crew did a cracking job on our side fence. Even the neighbor was impressed with how tidy they kept the site. Professional service from start to finish. Hard to find good ones like this. Highly recommended.", rating: 5 },
    { name: "Baz", location: "Deer Park, VIC", date: "6 Jan 2026", text: "Top shelf workmanship. No mucking around, just straight to work and a brilliant finish. Best fencing mob in the west for sure. Stoked with the result, thanks again Bob!", rating: 5 },
    { name: "Sarah M.", location: "Werribee, VIC", date: "12 Feb 2026", text: "⭐ ⭐ ⭐ ⭐ ⭐ - Great fencing service in Melbourne. Highly recommended. Ibrahim was professional and the quality of the Colorbond fence is top-notch.", rating: 5 },
    { name: "John S.", location: "Taylors Hill, VIC", date: "20 Nov 2025", text: "Very happy with our new Colorbond fence. Bob and the team were reliable, turned up when they said they would, and completed the job quickly. Workmanship is clean, tidy and exactly what we wanted. Highly recommend.", rating: 5 },
    { name: "Archie", location: "Werribee, VIC", date: "1 Sep 2025", text: "I recently hired Ibrahim (Vanguard Fencing) to build a timber fence at my property in Werribee, and I couldn't be happier with the result. He delivered outstanding workmanship, was prompt with communication, and showed up exactly when promised—no delays, no fuss. His quote was very reasonable, and he maintained a friendly, professional attitude throughout the entire job.", rating: 5 },
    { name: "Robert D.", location: "Albanvale, VIC", date: "4 Oct 2025", text: "Connected with VANGUARD FENCING and would recommend them. Great service and reliable workmanship.", rating: 5 },
    { name: "Scott Finlayson", location: "", date: "", text: "Excellent workmanship, competitive pricing and very efficient. Would highly recommend for any future work or recommendation for anyone to use.", rating: 5 }
  ];

  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);

  return (
    <div className="min-h-screen bg-background font-body">
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 ${isNavVisible ? "translate-y-0" : "-translate-y-full"} ${isNavTransparent ? "bg-transparent border-transparent" : "bg-white/95 backdrop-blur-sm border-b border-slate-200"}`}
      >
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
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,119,198,0.3)_0%,_rgba(255,119,182,0)_50%)]" />
        </div>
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

          <div className="w-full">
            <QuoteForm />
          </div>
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
            {[{ title: "Colorbond Fencing", img: colorbondImg, desc: "One of the most trusted options for Australian homes. Strong, stylish, and fire-resistant.