import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import serviceGateMotors from "@/assets/service-gate-motors.jpg";
import serviceGarageDoors from "@/assets/service-garage-doors.jpg";
import serviceRepair from "@/assets/service-repair.jpg";
import productMartinDoors from "@/assets/product-martin-doors.jpg";
import productMarantec from "@/assets/product-marantec.jpg";
import productNiceHansa from "@/assets/product-nice-hansa.jpg";
import aboutBuilding from "@/assets/about-building.jpg";

const Index = () => {
  const services = [
    {
      title: "Gate Motor Installation",
      description: "Professional installation of automated gate motors for residential and commercial properties.",
      image: serviceGateMotors,
    },
    {
      title: "Garage Door Systems",
      description: "Complete garage door solutions with premium Martin sectional doors and automated openers.",
      image: serviceGarageDoors,
    },
    {
      title: "Repair & Maintenance",
      description: "Expert repair and after-sales service for all gate motors and garage door systems.",
      image: serviceRepair,
    },
  ];

  const products = [
    {
      title: "Martin Garage Doors",
      description: "Premium steel sectional doors with superior safety features and elegant designs.",
      image: productMartinDoors,
      badge: "Premium",
    },
    {
      title: "Marantec Motors",
      description: "German-engineered garage door openers with cutting-edge technology and reliability.",
      image: productMarantec,
      badge: "German Quality",
    },
    {
      title: "Nice Hansa Gate Motors",
      description: "Italian-designed gate automation systems for smooth and secure access control.",
      image: productNiceHansa,
      badge: "Italian Design",
    },
  ];

  return (
    <Layout>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional electrical solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="group">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium brands trusted worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" className="group">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">About Mack Electric</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Mack Electric cc is a family-run business that was founded 54 years ago, in 1971. 
                We specialise in the supply, installation, and servicing of remote-controlled gate motors, 
                garage doors, and intercom systems.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Visit our showroom at 52 Nickel Street, Prosperita, where we display our beautiful 
                Martin garage doors and other premium products. Our experienced team is ready to help 
                you find the perfect solution for your home or business.
              </p>
              <Link to="/about">
                <Button size="lg" className="group">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <img
                src={aboutBuilding}
                alt="Mack Electric Building"
                className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Contact us today for a free consultation and quote. Our team is ready to bring your electrical solutions to life.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-lg px-8 py-6 animate-scale-in"
              style={{ animationDelay: '0.2s' }}
            >
              Contact Us Now
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
