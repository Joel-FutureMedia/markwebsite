import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import productMartinDoors from "@/assets/product-martin-doors.jpg";
import productMarantec from "@/assets/product-marantec.jpg";
import productNiceHansa from "@/assets/product-nice-hansa.jpg";

const Products = () => {
  const products = [
    {
      title: "Martin Garage Doors",
      description: "The world's finest, safest steel sectional garage doors. Martin Doors feature 34 safety upgrades including controlled descent device, side spring anchor brackets, concealed set screws, lock-on side brackets, curve shields, acrylic panes for windows, rolled edges, finger shield joint design, and de-burred steel parts. With two galvanized torsion springs, hot-dip galvanized steel, and hardware tested to 100,000 cycles, Martin offers unparalleled quality, durability, and safety. Available in various sizes and designs to match any architectural style.",
      image: productMartinDoors,
      badge: "Premium Quality",
    },
    {
      title: "Marantec Garage Door Openers",
      description: "German-engineered precision and reliability in garage door automation. Marantec openers feature advanced safety sensors, smooth operation, and whisper-quiet performance. With powerful motors, intelligent control systems, and energy-efficient designs, Marantec delivers the perfect balance of performance and longevity. Compatible with Martin doors and most other brands, these openers include remote controls, safety features, and easy-to-use programming for the ultimate convenience.",
      image: productMarantec,
      badge: "German Engineering",
    },
    {
      title: "Nice Hansa Gate Motors",
      description: "Italian-designed gate automation systems combining elegance with robust functionality. Nice Hansa motors provide smooth, reliable operation for sliding gates of all sizes. Featuring advanced obstacle detection, adjustable speed settings, and weather-resistant construction, these motors are built to withstand Namibia's climate. Complete with remote controls, safety systems, and backup battery options, Nice Hansa ensures secure and convenient access control for your property.",
      image: productNiceHansa,
      badge: "Italian Design",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Our Products
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            We are authorised dealers for the world's leading brands in automated access control. 
            Quality, safety, and reliability you can trust.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary text-center mb-12 animate-fade-in-up">
            Why Our Products Stand Out
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up">
              <h3 className="text-xl font-bold text-primary mb-2">Superior Safety</h3>
              <p className="text-muted-foreground">
                Industry-leading safety features protect your family and property.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-xl font-bold text-primary mb-2">Built to Last</h3>
              <p className="text-muted-foreground">
                Premium materials and construction ensure decades of reliable service.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-bold text-primary mb-2">Beautiful Design</h3>
              <p className="text-muted-foreground">
                Elegant aesthetics that enhance your property's visual appeal.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-xl font-bold text-primary mb-2">Easy Operation</h3>
              <p className="text-muted-foreground">
                User-friendly controls and smooth automation for effortless use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Visit Our Showroom
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            See our products in person at 52 Nickel Street, Prosperita. Our team is ready to show you 
            the quality and craftsmanship that sets these products apart.
          </p>
          <a
            href="/contact"
            className="inline-block bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 animate-scale-in"
            style={{ animationDelay: '0.2s' }}
          >
            Schedule a Visit
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
