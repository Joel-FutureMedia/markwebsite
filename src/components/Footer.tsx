import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img src={logo} alt="Mack Electric" className="h-12 w-auto" />
            <p className="text-primary-foreground/80">
              Family-run business since 1971, providing premium electrical solutions for homes and businesses in Namibia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-secondary transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-secondary transition-colors">Products</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>52 Nickel Street, Prosperita, Windhoek, Namibia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:061225160" className="hover:text-secondary transition-colors">061 225 160</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:mack@iway.na" className="hover:text-secondary transition-colors">mack@iway.na</a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-lg font-bold mb-4">Working Hours</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Mon - Thu</p>
                  <p className="text-primary-foreground/80">7:30 AM - 1:00 PM</p>
                  <p className="text-primary-foreground/80">2:00 PM - 5:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Friday</p>
                  <p className="text-primary-foreground/80">7:30 AM - 1:00 PM</p>
                  <p className="text-primary-foreground/80">2:00 PM - 4:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Sat - Sun</p>
                  <p className="text-primary-foreground/80">Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Map */}
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9384883796434!2d17.081789!3d-22.570833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1c0b1b0b0b0b0b0b%3A0x0!2s52%20Nickel%20Street%2C%20Windhoek!5e0!3m2!1sen!2sna!4v1234567890"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mack Electric Location"
          />
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/80">
            © {new Date().getFullYear()} Mack Electric cc. All rights reserved. Serving Namibia since 1971.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
