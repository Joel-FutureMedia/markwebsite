import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroGarageDoor from "@/assets/hero-garage-door.jpg";
import heroGateMotor from "@/assets/hero-gate-motor.jpg";
import heroIntercom from "@/assets/hero-intercom.jpg";

const slides = [
  {
    image: heroGarageDoor,
    title: "Professional Garage Door Installation",
    description: "Expert installation and servicing of automated garage doors with premium electric openers for residential and commercial properties across Namibia.",
  },
  {
    image: heroGateMotor,
    title: "Remote-Controlled Gate Motors",
    description: "Specialised installation and servicing of automated gate motors and related electric gate systems for secure, convenient property access.",
  },
  {
    image: heroIntercom,
    title: "Complete Electric Gate Systems",
    description: "Professional installation, maintenance, and servicing of remote-controlled gate motors, garage doors, and electric automation systems.",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative h-full">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl animate-fade-in-up">
                  <div className="mb-4 animate-slide-in">
                    <span className="inline-block bg-secondary/90 text-secondary-foreground px-6 py-3 rounded-full text-lg md:text-xl font-bold shadow-lg backdrop-blur-sm">
                      54 Years in Business
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-slide-in" style={{animationDelay: '0.1s'}}>
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-8" style={{animationDelay: '0.2s'}}>
                    {slide.description}
                  </p>
                  <Button 
                    size="lg" 
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 animate-scale-in"
                    style={{animationDelay: '0.4s'}}
                    onClick={() => window.location.href = '/contact'}
                  >
                    Get a Free Quote
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current 
                ? "bg-secondary w-12" 
                : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
