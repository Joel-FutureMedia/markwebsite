import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import serviceGateMotors from "@/assets/service-gate-motors.jpg";
import serviceGarageDoors from "@/assets/service-garage-doors.jpg";
import serviceRepair from "@/assets/service-repair.jpg";
import serviceIntercom from "@/assets/service-intercom.jpg";

const Services = () => {
  const services = [
    {
      title: "Gate Motor Installation",
      description: "Professional installation of automated gate motors for residential and commercial properties. We work with premium Nice Hansa gate motors that provide smooth, reliable operation and advanced security features. Our installations include comprehensive setup, testing, and training on proper usage.",
      image: serviceGateMotors,
    },
    {
      title: "Garage Door Installation",
      description: "Complete garage door solutions featuring Martin's world-renowned sectional doors. Our installations include precise fitting, motor setup, and safety system integration. Martin doors offer superior insulation, safety features, and elegant designs that enhance your property's value and curb appeal.",
      image: serviceGarageDoors,
    },
    {
      title: "Repair & Maintenance Services",
      description: "Expert repair and maintenance services for all brands of gate motors and garage doors. Our experienced technicians diagnose and fix issues quickly, ensuring minimal downtime. We offer scheduled maintenance plans to keep your systems running smoothly and prevent costly breakdowns.",
      image: serviceRepair,
    },
    {
      title: "Intercom System Installation",
      description: "Modern intercom solutions for enhanced security and convenience. We install state-of-the-art video and audio intercom systems that integrate seamlessly with your gate or door access control. Perfect for homes, apartments, and commercial buildings requiring secure visitor management.",
      image: serviceIntercom,
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Professional electrical solutions with 54 years of expertise. From installation to maintenance, 
            we provide comprehensive services for all your automated access control needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in-up">
            Why Choose Mack Electric?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold text-primary">54</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">Years of Experience</h3>
              <p className="text-muted-foreground">
                Family-run business serving Namibia since 1971 with unmatched expertise and dedication.
              </p>
            </div>
            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🏆</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">Premium Brands</h3>
              <p className="text-muted-foreground">
                Authorised dealers for Martin, Marantec, and Nice Hansa - the world's finest brands.
              </p>
            </div>
            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">Expert Installation</h3>
              <p className="text-muted-foreground">
                Professional installation and ongoing support ensuring perfect operation and longevity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Need Our Services?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Get in touch with our team for a free consultation. We'll help you find the perfect solution for your needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 animate-scale-in"
            style={{ animationDelay: '0.2s' }}
          >
            Request a Quote
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
