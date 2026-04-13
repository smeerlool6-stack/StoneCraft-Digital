import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FooterSection() {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-md mx-auto mb-12">
          <a href="tel:0477194480">
            <Button size="lg" className="w-full h-20 text-2xl font-black uppercase tracking-widest bg-white hover:bg-primary hover:text-white text-slate-950 transition-all shadow-2xl group mb-4">
              <Phone className="mr-3 h-8 w-8 group-hover:scale-110 transition-transform" /> 0477 194 480
            </Button>
          </a>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Werribee's Leading Fencing Team</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-t border-white/10 pt-12 text-slate-400">
          <p className="flex items-center justify-center gap-2"><Phone className="w-5 h-5" /> 0477 194 480</p>
          <p>VanguardFencing.com.au</p>
          <a href="https://abr.business.gov.au/ABN/View?id=84598193178" target="_blank" rel="noreferrer" className="flex items-center justify-center font-bold text-slate-300 hover:text-white transition-colors underline underline-offset-4">
            ABN 84598193178
          </a>
        </div>
        <div className="mt-8 text-slate-600 text-sm">&copy; 2024 Vanguard Fencing. All rights reserved.</div>
      </div>
    </footer>
  );
}
