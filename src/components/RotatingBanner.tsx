import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface BannerData {
  title: string;
  description: string;
  image: string;
}

interface RotatingBannerProps {
  banners: BannerData[];
  interval?: number;
  ctaText?: string;
  ctaLink?: string;
}

const RotatingBanner = ({ 
  banners,
  interval = 5000,
  ctaText = "Contact Us", 
  ctaLink = "/contact"
}: RotatingBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Show banner after 500ms (quickly)
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!isVisible || isDismissed) return;

    const rotateTimer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
        setIsTransitioning(false);
      }, 300);
    }, interval);

    return () => clearInterval(rotateTimer);
  }, [isVisible, isDismissed, banners.length, interval]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => setIsDismissed(true), 300);
  };

  if (isDismissed) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div
      className={`fixed bottom-8 right-8 max-w-sm bg-card border-2 border-primary rounded-xl shadow-2xl overflow-hidden z-50 transition-all duration-500 transform ${
        isVisible ? "translate-x-0 opacity-100 scale-100" : "translate-x-full opacity-0 scale-95"
      }`}
    >
      <button
        onClick={handleDismiss}
        className="absolute top-3 right-3 text-muted-foreground hover:text-foreground bg-background/80 hover:bg-background rounded-full p-1.5 transition-colors z-10"
      >
        <X className="w-4 h-4" />
      </button>

      <div className={`transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={currentBanner.image}
            alt={currentBanner.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        </div>

        <div className="p-5">
          <h3 className="text-xl font-bold text-primary mb-2 animate-fade-in-up">
            {currentBanner.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {currentBanner.description}
          </p>
          <a href={ctaLink}>
            <Button className="w-full group animate-scale-in" style={{ animationDelay: '0.2s' }}>
              {ctaText}
              <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Button>
          </a>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {banners.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? "bg-primary w-6" 
                : "bg-muted-foreground/30 w-1.5"
            }`}
          />
        ))}
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 animate-glow" />
      </div>
    </div>
  );
};

export default RotatingBanner;
