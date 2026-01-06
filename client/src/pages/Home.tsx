import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Phone, ArrowRight, Star, Quote, CheckCircle2, Hammer, HardHat, BrickWall } from "lucide-react";

// Asset Imports
import heroImage from "@assets/generated_images/professional_masonry_worker_laying_bricks_at_sunset.png";
import project1 from "@assets/generated_images/elegant_stone_patio_with_fire_pit.png";
import project2 from "@assets/generated_images/stone_retaining_wall_in_garden.png";
import project3 from "@assets/generated_images/brick_house_facade_detail.png";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background font-body">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60" /> {/* Dark Overlay */}
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-block px-3 py-1 mb-4 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            <span className="text-white/90 text-sm font-medium tracking-widest uppercase">Premium Masonry Services</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 tracking-tight leading-tight">
            BUILT TO LAST <br />
            <span className="text-primary">SET IN STONE</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Expert craftsmanship for patios, retaining walls, and custom brickwork. 
            We build the foundation of your dreams.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg font-bold uppercase tracking-wider bg-primary hover:bg-primary/90 text-white border-2 border-transparent shadow-[0_0_20px_rgba(220,38,38,0.3)] w-full sm:w-auto"
            >
              <Phone className="mr-2 h-5 w-5" /> Call Us Now
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection("overview")}
              className="h-14 px-8 text-lg font-bold uppercase tracking-wider text-white border-2 border-white/50 hover:bg-white/10 hover:text-white hover:border-white bg-transparent w-full sm:w-auto"
            >
              Quick Overview
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION (Anchor destination) */}
      <section id="overview" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <BrickWall className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Custom Brickwork</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                From structural repairs to ornamental facades, our master masons deliver precision in every brick laid.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <Hammer className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Stone Patios</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Transform your outdoor living space with durable, elegant natural stone installations designed for longevity.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <HardHat className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold">Retaining Walls</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Functional and aesthetic solutions to manage your landscape with structural integrity and style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MIDDLE SECTION (Our Work / Gallery) */}
      <section className="py-20 bg-secondary/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">RECENT PROJECTS</h2>
            <div className="h-1 w-24 bg-primary mx-auto" />
          </div>
          
          <Carousel className="w-full max-w-5xl mx-auto" opts={{ loop: true }}>
            <CarouselContent>
              {[
                { img: project1, title: "Outdoor Living Space", desc: "Flagstone patio with custom fire pit" },
                { img: project2, title: "Garden Retaining Wall", desc: "Natural stone landscape integration" },
                { img: project3, title: "Heritage Restoration", desc: "Detailed brick facade renovation" },
              ].map((item, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="overflow-hidden border-0 shadow-lg group">
                      <CardContent className="p-0 relative aspect-[4/3] md:aspect-[16/9]">
                        <img 
                          src={item.img} 
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-2">{item.title}</h3>
                          <p className="text-white/80 text-lg">{item.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-white/10 hover:bg-white text-white hover:text-black border-0 backdrop-blur-md h-12 w-12" />
            <CarouselNext className="right-4 bg-white/10 hover:bg-white text-white hover:text-black border-0 backdrop-blur-md h-12 w-12" />
          </Carousel>
        </div>
      </section>

      {/* 4. SOCIAL PROOF (Reviews) */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">CLIENT REVIEWS</h2>
            <div className="flex justify-center gap-1 text-primary mb-2">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <Star key={i} className="fill-current w-6 h-6" />
              ))}
            </div>
            <p className="text-muted-foreground">Trusted by homeowners across the region</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { 
                name: "Robert Fox", 
                role: "Homeowner",
                text: "The team was incredibly professional. They transformed our crumbling backyard wall into a beautiful stone feature. The craftsmanship is obvious." 
              },
              { 
                name: "Sarah Jenkins", 
                role: "Property Manager", 
                text: "Fast, clean, and reliable. I've hired many contractors over the years, but SolidStone is on another level. Highly recommended." 
              },
              { 
                name: "Michael Chen", 
                role: "Homeowner", 
                text: "Absolute perfectionists. They matched the new brickwork to our 1920s home exactly. You can't even tell where the old work ends and new begins." 
              }
            ].map((review, index) => (
              <Card key={index} className="bg-secondary/10 border-0 shadow-sm relative overflow-visible mt-6">
                <div className="absolute -top-6 left-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                  <Quote className="w-6 h-6 fill-current" />
                </div>
                <CardContent className="pt-12 pb-8 px-8">
                  <div className="flex gap-1 text-primary mb-4">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star key={i} className="fill-current w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-lg italic text-muted-foreground mb-6 leading-relaxed">"{review.text}"</p>
                  <div>
                    <h4 className="font-heading font-bold text-lg">{review.name}</h4>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{review.role}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-heading font-bold mb-2">SOLID<span className="text-primary">STONE</span></h2>
              <p className="text-stone-400">Building foundations for the future.</p>
            </div>
            
            <div className="text-center">
              <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold h-16 px-10 text-xl uppercase tracking-wider">
                Get a Free Quote
              </Button>
            </div>
            
            <div className="text-center md:text-right space-y-2 text-stone-300">
              <p className="flex items-center justify-center md:justify-end gap-2">
                <Phone className="w-5 h-5 text-primary" /> (555) 123-4567
              </p>
              <p>contact@solidstone.com</p>
              <p>123 Masonry Lane, Stone City, ST</p>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-stone-500 text-sm">
            &copy; 2024 SolidStone Masonry. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}