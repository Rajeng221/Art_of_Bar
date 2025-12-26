import { Link } from "react-router-dom";
import { Wine, GlassWater, Sparkles, ArrowRight, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import LocationCard from "@/components/LocationCard";
import DrinkCard from "@/components/DrinkCard";
import heroImage from "@/assets/hero-bar.jpg";
import cocktailImage from "@/assets/cocktail-1.jpg";
import mocktailImage from "@/assets/mocktail-1.jpg";
import specialImage from "@/assets/special-drink.jpg";

const Index = () => {
  const services = [
    {
      icon: <Wine className="w-7 h-7" />,
      title: "Premium Cocktails",
      description: "Expertly crafted cocktails using premium spirits and fresh ingredients for an unforgettable experience.",
    },
    {
      icon: <GlassWater className="w-7 h-7" />,
      title: "Refreshing Mocktails",
      description: "Delicious non-alcoholic creations bursting with flavor for guests of all preferences.",
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Signature Specials",
      description: "Unique house creations featuring molecular mixology and theatrical presentations.",
    },
  ];

  const locations = [
    { city: "Delhi", description: "Serving the capital with premium bar experiences for corporate events and celebrations." },
    { city: "Agra", description: "Bringing sophistication to the city of love for weddings and grand occasions." },
    { city: "Jaipur", description: "Adding royal elegance to Rajasthan's celebrations with our signature service." },
  ];

  const featuredDrinks = [
    {
      name: "Golden Hour",
      description: "A smooth blend of whiskey, honey, and citrus with gold shimmer",
      image: cocktailImage,
      category: "Cocktail",
      ingredients: ["Whiskey", "Honey", "Lemon", "Gold Dust"],
    },
    {
      name: "Tropical Paradise",
      description: "Refreshing blend of exotic fruits with mint and sparkling water",
      image: mocktailImage,
      category: "Mocktail",
      ingredients: ["Mango", "Passion Fruit", "Mint", "Soda"],
    },
    {
      name: "Smoky Enigma",
      description: "Our signature creation with dramatic smoke presentation",
      image: specialImage,
      category: "Special",
      ingredients: ["Secret Blend", "Smoke Infusion", "Citrus"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal" />
        
        <div className="relative z-10 container mx-auto px-4 text-center py-32">
          <div className="animate-fade-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Star className="w-5 h-5 text-gold fill-gold" />
              <span className="text-gold font-body text-sm uppercase tracking-widest">
                Premium Bar Catering
              </span>
              <Star className="w-5 h-5 text-gold fill-gold" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-foreground">The</span>{" "}
              <span className="text-gradient-gold">Art of Bar</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed">
              Elevating your events with masterfully crafted cocktails, mocktails, and signature drinks across Delhi, Agra & Jaipur
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/menu"
                className="btn-gold px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="glass-card px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider text-foreground hover:text-gold transition-colors inline-flex items-center justify-center"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-gold/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-gold rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-gold font-body text-sm uppercase tracking-widest">
              What We Offer
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3">
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`animate-fade-up delay-${(index + 1) * 100}`}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Drinks */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-gold font-body text-sm uppercase tracking-widest">
              Taste Excellence
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3">
              Featured Drinks
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDrinks.map((drink) => (
              <DrinkCard key={drink.name} {...drink} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="btn-gold px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider inline-flex items-center gap-2"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-gold font-body text-sm uppercase tracking-widest">
              Serving Excellence
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3">
              Our Locations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {locations.map((location) => (
              <LocationCard key={location.city} {...location} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-amber/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card rounded-2xl p-12 md:p-16 text-center max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Elevate Your Event?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let us bring the art of mixology to your celebration. Contact us today for a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-gold px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider"
              >
                Get in Touch
              </Link>
              <Link
                to="/review"
                className="glass-card px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider text-foreground hover:text-gold transition-colors"
              >
                Rate Our Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
