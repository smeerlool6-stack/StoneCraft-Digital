import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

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
  const emailJsRef = useRef<typeof import("@emailjs/browser").default | null>(null);
  const emailJsInitRef = useRef(false);

  const getEmailJS = async () => {
    if (!emailJsRef.current) {
      const module = await import("@emailjs/browser");
      emailJsRef.current = module.default;
    }
    if (!emailJsInitRef.current) {
      emailJsRef.current.init("Q85FtweagApcAOwt5");
      emailJsInitRef.current = true;
    }
    return emailJsRef.current;
  };

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const initializeEmailJSOnInteraction = () => {
      void getEmailJS();
    };
    form.addEventListener("focusin", initializeEmailJSOnInteraction, { once: true });
    return () => form.removeEventListener("focusin", initializeEmailJSOnInteraction);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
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
      try {
        const emailjs = await getEmailJS();
        await emailjs.sendForm("service_kf7zabu", "template_lb4nmli", formRef.current, "Q85FtweagApcAOwt5");
        setIsSubmitted(true);
        onSubmit?.();
      } catch (error) {
        console.error("EmailJS Error:", error);
        alert("Failed to send the quote request. Please try calling us instead.");
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-slate-900 border-4 border-slate-700 p-12 rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="text-center py-8 space-y-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <p className="text-white font-bold text-2xl">Quote Request Sent!</p>
          <p className="text-slate-300 text-lg">We'll be in touch within 24 hours.</p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline" className="font-bold uppercase tracking-wider text-slate-900 mt-6">Send Another Quote</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border-4 border-slate-700 p-8 rounded-3xl shadow-2xl">
      <h3 className="text-3xl md:text-4xl font-heading font-black mb-3 uppercase text-white tracking-tight">Get An Instant Quote Today</h3>
      <p className="text-slate-300 text-lg mb-8 font-semibold">Call us on 0477 194 480 or fill out the form.</p>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <input 
            type="text" 
            name="suburb" 
            required 
            placeholder="Suburb (eg. Werribee)" 
            value={quoteData.suburb} 
            onChange={(e) => setQuoteData({ ...quoteData, suburb: e.target.value })} 
            className={`w-full h-14 px-5 rounded-lg border-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all bg-slate-800 font-semibold text-base ${formErrors.includes("suburb") ? "border-red-500" : "border-slate-700"}`}
          />
        </div>

        <div className="space-y-2">
          <select 
            name="timing" 
            value={quoteData.timing} 
            onChange={(e) => setQuoteData({ ...quoteData, timing: e.target.value })} 
            className={`w-full h-14 px-5 rounded-lg border-2 text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none bg-slate-800 cursor-pointer appearance-none font-semibold text-base ${formErrors.includes("timing") ? "border-red-500" : "border-slate-700"}`}
          >
            <option value="" className="text-slate-900">When do you want the job done?</option>
            <option value="ASAP" className="text-slate-900">ASAP</option>
            <option value="1-2 weeks" className="text-slate-900">1-2 weeks</option>
            <option value="1-2 months" className="text-slate-900">1-2 months</option>
            <option value="Planning stage" className="text-slate-900">Planning stage</option>
          </select>
        </div>

        <div className="space-y-2">
          <textarea 
            name="details" 
            required 
            placeholder="Details of what you need done. Eg. Hi, Require quote for timber / colorbond / aluminium / glass pool fence for home / business" 
            value={quoteData.details} 
            onChange={(e) => setQuoteData({ ...quoteData, details: e.target.value })} 
            className={`w-full h-28 px-5 py-4 rounded-lg border-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none resize-none transition-all bg-slate-800 font-semibold text-base ${formErrors.includes("details") ? "border-red-500" : "border-slate-700"}`}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <input 
              type="text" 
              name="name" 
              required 
              placeholder="First Name" 
              value={quoteData.name} 
              onChange={(e) => setQuoteData({ ...quoteData, name: e.target.value })} 
              className={`w-full h-14 px-5 rounded-lg border-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all bg-slate-800 font-semibold text-base ${formErrors.includes("name") ? "border-red-500" : "border-slate-700"}`}
            />
          </div>

          <div className="space-y-2">
            <input 
              type="tel" 
              name="phone" 
              required 
              placeholder="Your Phone Number" 
              value={quoteData.phone} 
              onChange={(e) => setQuoteData({ ...quoteData, phone: e.target.value })} 
              className={`w-full h-14 px-5 rounded-lg border-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all bg-slate-800 font-semibold text-base ${formErrors.includes("phone") ? "border-red-500" : "border-slate-700"}`}
            />
          </div>
        </div>

        <div className="space-y-2">
          <input 
            type="email" 
            name="email" 
            required 
            placeholder="Email (name@gmail.com)" 
            value={quoteData.email} 
            onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })} 
            className={`w-full h-14 px-5 rounded-lg border-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all bg-slate-800 font-semibold text-base ${formErrors.includes("email") ? "border-red-500" : "border-slate-700"}`}
          />
        </div>

        <Button type="submit" className="w-full h-16 bg-blue-900 hover:bg-blue-800 text-white font-black uppercase tracking-widest transition-all shadow-lg text-lg border-2 border-blue-700 rounded-lg mt-6">Get Quote</Button>
      </form>
    </div>
  );
}
