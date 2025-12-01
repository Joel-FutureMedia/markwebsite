import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface PopOutBannerProps {
  title: string;
  description: string;
  image: string;
  ctaText?: string;
  ctaLink?: string;
  delay?: number;
}

const PopOutBanner = ({ 
  title, 
  description, 
  image, 
  ctaText = "Learn More", 
  ctaLink = "/services",
  delay = 0 
}: PopOutBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => setIsDismissed(true), 300);
  };

  if (isDismissed) return null;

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

      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-primary mb-2 animate-fade-in-up">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {description}
        </p>
        <a href={ctaLink}>
          <Button className="w-full group animate-scale-in" style={{ animationDelay: '0.2s' }}>
            {ctaText}
            <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
          </Button>
        </a>
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 animate-glow" />
      </div>
    </div>
  );
};

export default PopOutBanner;
