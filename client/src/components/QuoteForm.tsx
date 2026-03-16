import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import emailjs from "@emailjs/browser";

interface QuoteFormProps {
  onSubmit?: () => void;
}

export default function QuoteForm({ onSubmit }: QuoteFormProps) {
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

  const handleSubmit = (e: React.FormEvent) => {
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
          onSubmit?.();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Failed to send the quote request. Please try calling us instead.");
        }
      );
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-primary animate-in fade-in zoom-in duration-500">
        <div className="text-center py-12 space-y-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <p className="text-slate-900 font-bold text-2xl">Quote Request Sent!</p>
          <p className="text-slate-600 text-lg">We'll be in touch within 24 hours.</p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline" className="font-bold uppercase tracking-wider mt-6">Send Another Quote</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-primary">
      <h3 className="text-3xl font-heading font-bold mb-1 uppercase text-slate-900 tracking-tight">Get Instant Quote</h3>
      <p className="text-slate-500 text-sm mb-6 uppercase tracking-wider font-semibold">Today</p>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1 col-span-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Your Name</label>
            <input 
              type="text" 
              name="name" 
              required 
              placeholder="Name" 
              value={quoteData.name} 
              onChange={(e) => setQuoteData({ ...quoteData, name: e.target.value })} 
              className={`w-full h-11 px-4 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white font-semibold ${formErrors.includes("name") ? "border-red-500" : "border-slate-200"}`}
            />
          </div>
          
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email</label>
            <input 
              type="email" 
              name="email" 
              required 
              placeholder="Email" 
              value={quoteData.email} 
              onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })} 
              className={`w-full h-11 px-4 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white font-semibold ${formErrors.includes("email") ? "border-red-500" : "border-slate-200"}`}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Phone</label>
            <input 
              type="tel" 
              name="phone" 
              required 
              placeholder="Phone" 
              value={quoteData.phone} 
              onChange={(e) => setQuoteData({ ...quoteData, phone: e.target.value })} 
              className={`w-full h-11 px-4 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white font-semibold ${formErrors.includes("phone") ? "border-red-500" : "border-slate-200"}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Suburb</label>
            <input 
              type="text" 
              name="suburb" 
              required 
              placeholder="Suburb" 
              value={quoteData.suburb} 
              onChange={(e) => setQuoteData({ ...quoteData, suburb: e.target.value })} 
              className={`w-full h-11 px-4 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all bg-white font-semibold ${formErrors.includes("suburb") ? "border-red-500" : "border-slate-200"}`}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Service Type</label>
            <select 
              name="service" 
              value={quoteData.service} 
              onChange={(e) => setQuoteData({ ...quoteData, service: e.target.value })} 
              className="w-full h-11 px-4 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none font-semibold"
            >
              <option value="General Fencing Inquiry">General Inquiry</option>
              <option value="Colorbond Fencing">Colorbond</option>
              <option value="Timber Fencing">Timber</option>
              <option value="Glass Pool Fencing">Glass Pool</option>
              <option value="Aluminium Fencing">Aluminium</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Fence Length</label>
            <select 
              name="length" 
              value={quoteData.length} 
              onChange={(e) => setQuoteData({ ...quoteData, length: e.target.value })} 
              className="w-full h-11 px-4 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none font-semibold"
            >
              <option value="Under 10m">Under 10m</option>
              <option value="10-20m">10-20m</option>
              <option value="20-30m">20-30m</option>
              <option value="30m+">30m+</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Timeline</label>
            <select 
              name="timing" 
              value={quoteData.timing} 
              onChange={(e) => setQuoteData({ ...quoteData, timing: e.target.value })} 
              className={`w-full h-11 px-4 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none font-semibold ${formErrors.includes("timing") ? "border-red-500" : "border-slate-200"}`}
            >
              <option value="">Select timeline</option>
              <option value="ASAP">ASAP</option>
              <option value="1-2 weeks">1-2 weeks</option>
              <option value="1-2 months">1-2 months</option>
              <option value="Planning stage">Planning stage</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Project Details</label>
          <textarea 
            name="details" 
            required 
            placeholder="Tell us about your project..." 
            value={quoteData.details} 
            onChange={(e) => setQuoteData({ ...quoteData, details: e.target.value })} 
            className={`w-full h-24 px-4 py-3 rounded-lg border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all bg-white font-semibold ${formErrors.includes("details") ? "border-red-500" : "border-slate-200"}`}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Gate?</label>
          <select 
            name="gate" 
            value={quoteData.gate} 
            onChange={(e) => setQuoteData({ ...quoteData, gate: e.target.value })} 
            className="w-full h-11 px-4 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none bg-white cursor-pointer appearance-none font-semibold"
          >
            <option value="No">No Gate</option>
            <option value="Single Gate">Single Gate</option>
            <option value="Double Gate">Double Gate</option>
          </select>
        </div>

        <Button type="submit" className="w-full h-14 bg-slate-950 text-white hover:bg-primary font-bold uppercase tracking-widest transition-all shadow-lg text-lg">Get Quote</Button>
        <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest italic">Free consultation with no obligations</p>
      </form>
    </div>
  );
}
