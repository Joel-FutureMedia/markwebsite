import Layout from "@/components/Layout";
import aboutBuilding from "@/assets/about-building.jpg";
import teamPhoto from "@/assets/team-photo.jpg";
import { Clock, MapPin, Phone, Mail } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            About Mack Electric
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            54 years of excellence in electrical solutions
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <img
                src={aboutBuilding}
                alt="Mack Electric Building"
                className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-4xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Mack Electric cc is a family-run business that was founded 54 years ago, in 1971. 
                What started as a small electrical services company has grown into Namibia's trusted 
                provider of premium automated access control solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At Mack Electric, we specialise in the supply, installation, and servicing of 
                remote-controlled gate motors, garage doors, and intercom systems. We are proud 
                authorised dealers for Martin Garage Doors, Marantec Garage Door Openers, and 
                Nice Hansa Gate Motors - three of the world's most respected brands.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to quality, safety, and customer satisfaction has remained unchanged 
                for nearly five decades. We continue to serve our community with the same dedication 
                and expertise that our founders established in 1971.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary text-center mb-6 animate-fade-in-up">
              Meet Our Family Team
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Three generations of dedication, expertise, and commitment to excellence in electrical solutions.
            </p>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <img
                src={teamPhoto}
                alt="Mack Electric Family Team"
                className="rounded-lg shadow-2xl w-full hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in-up">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up">
              <h3 className="text-2xl font-bold text-primary mb-4">Quality First</h3>
              <p className="text-muted-foreground leading-relaxed">
                We only work with the finest brands and materials, ensuring every installation 
                meets the highest standards of quality and safety.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-bold text-primary mb-4">Family Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                As a family-run business, we treat every customer like family. Our personalised 
                service and attention to detail set us apart.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold text-primary mb-4">Expert Knowledge</h3>
              <p className="text-muted-foreground leading-relaxed">
                54 years of experience means we've seen it all. Trust our expertise to 
                provide the best solutions for your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Section */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in-up">
            Visit Our Showroom
          </h2>
          <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-lg p-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <p className="text-lg text-muted-foreground mb-8 text-center leading-relaxed">
              We invite you to visit our showroom at 52 Nickel Street, Prosperita, Windhoek. 
              See our beautiful Martin garage doors on display and discuss your project with our 
              experienced team.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-1">Location</h3>
                  <p className="text-muted-foreground">
                    52 Nickel Street, Prosperita<br />
                    Windhoek, Namibia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-1">Working Hours</h3>
                  <p className="text-muted-foreground">
                    Mon-Thu: 7:30 AM - 5:00 PM<br />
                    Friday: 7:30 AM - 4:00 PM<br />
                    Sat-Sun: Closed
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-1">Phone</h3>
                  <a href="tel:061225160" className="text-primary hover:text-primary/80 transition-colors">
                    061 225 160
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email</h3>
                  <a href="mailto:mack@iway.na" className="text-primary hover:text-primary/80 transition-colors">
                    mack@iway.na
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Work With Us?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss your project. Contact us today for expert advice and a free quote.
          </p>
          <a
            href="/contact"
            className="inline-block bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 animate-scale-in"
            style={{ animationDelay: '0.2s' }}
          >
            Get in Touch
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default About;
