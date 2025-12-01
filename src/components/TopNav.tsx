import { Mail, Phone, MapPin } from "lucide-react";

const TopNav = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-6">
            <a 
              href="mailto:mack@iway.na" 
              className="flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>mack@iway.na</span>
            </a>
            <a 
              href="tel:061225160" 
              className="flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>061 225 160</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>52 Nickel Street, Windhoek, Namibia</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
