import { lazy, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const HeroSection = lazy(() => import("@/components/home/HeroSection"));
const ServicesSection = lazy(() => import("@/components/home/ServicesSection"));
const ReviewsSection = lazy(() => import("@/components/home/ReviewsSection"));
const ContactSection = lazy(() => import("@/components/home/ContactSection"));

function DelayedSection({ fallback, children, delay = 0 }: { fallback: React.ReactNode; children: React.ReactNode; delay?: number }) {
  const [ready, setReady] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const timer = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return ready ? <>{children}</> : <>{fallback}</>;
}

export default function Home() {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isNavTransparent, setIsNavTransparent] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavState = () => {
      const currentScrollY = window.scrollY;
      setIsNavTransparent(currentScrollY < 50);
      setIsNavVisible(!(currentScrollY > lastScrollY && currentScrollY > 100));
      lastScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-body">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 ${isNavVisible ? "translate-y-0" : "-translate-y-full"} ${isNavTransparent ? "bg-transparent border-transparent" : "bg-white/95 backdrop-blur-sm border-b border-slate-200"}`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-end">
          <a href="tel:0477194480">
            <Button size="sm" className="bg-primary text-white font-bold rounded-full px-6 shadow-lg"><Phone className="mr-2 h-4 w-4" /> 0477 194 480</Button>
          </a>
        </div>
      </nav>

      <Suspense fallback={<div className="relative min-h-[90vh] pt-20 bg-slate-950" />}>
        <HeroSection />
      </Suspense>
      <DelayedSection delay={120} fallback={<div className="py-16 bg-white" />}>
        <Suspense fallback={<div className="py-16 bg-white" />}>
          <ServicesSection />
        </Suspense>
      </DelayedSection>
      <DelayedSection delay={240} fallback={<div className="py-20 md:py-32 bg-white" />}>
        <Suspense fallback={<div className="py-20 md:py-32 bg-white" />}>
          <ReviewsSection />
        </Suspense>
      </DelayedSection>
      <DelayedSection delay={360} fallback={<div className="bg-slate-950 text-white py-16" />}>
        <Suspense fallback={<div className="bg-slate-950 text-white py-16" />}>
          <ContactSection />
        </Suspense>
      </DelayedSection>
    </div>
  );
}
