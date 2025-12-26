import { useState } from "react";
import { Wine, GlassWater, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DrinkCard from "@/components/DrinkCard";
import cocktailImage from "@/assets/cocktail-1.jpg";
import mocktailImage from "@/assets/mocktail-1.jpg";
import specialImage from "@/assets/special-drink.jpg";

type Category = "all" | "cocktail" | "mocktail" | "special";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const categories = [
    { id: "all" as Category, name: "All Drinks", icon: null },
    { id: "cocktail" as Category, name: "Cocktails", icon: <Wine className="w-5 h-5" /> },
    { id: "mocktail" as Category, name: "Mocktails", icon: <GlassWater className="w-5 h-5" /> },
    { id: "special" as Category, name: "Specials", icon: <Sparkles className="w-5 h-5" /> },
  ];

  const drinks = [
    {
      name: "Golden Hour",
      description: "A smooth blend of whiskey, honey, and citrus with gold shimmer",
      image: cocktailImage,
      category: "Cocktail",
      ingredients: ["Whiskey", "Honey", "Lemon", "Gold Dust"],
    },
    {
      name: "Sunset Boulevard",
      description: "Tequila-based cocktail with orange and pomegranate notes",
      image: cocktailImage,
      category: "Cocktail",
      ingredients: ["Tequila", "Orange", "Pomegranate", "Lime"],
    },
    {
      name: "Midnight Jazz",
      description: "Dark rum with coffee liqueur and vanilla essence",
      image: cocktailImage,
      category: "Cocktail",
      ingredients: ["Dark Rum", "Coffee Liqueur", "Vanilla", "Cream"],
    },
    {
      name: "Tropical Paradise",
      description: "Refreshing blend of exotic fruits with mint and sparkling water",
      image: mocktailImage,
      category: "Mocktail",
      ingredients: ["Mango", "Passion Fruit", "Mint", "Soda"],
    },
    {
      name: "Berry Bliss",
      description: "Mixed berries with lavender syrup and elderflower",
      image: mocktailImage,
      category: "Mocktail",
      ingredients: ["Mixed Berries", "Lavender", "Elderflower", "Lime"],
    },
    {
      name: "Citrus Garden",
      description: "Fresh citrus medley with rosemary and honey",
      image: mocktailImage,
      category: "Mocktail",
      ingredients: ["Orange", "Grapefruit", "Rosemary", "Honey"],
    },
    {
      name: "Smoky Enigma",
      description: "Our signature creation with dramatic smoke presentation",
      image: specialImage,
      category: "Special",
      ingredients: ["Secret Blend", "Smoke Infusion", "Citrus"],
    },
    {
      name: "Fire & Ice",
      description: "Theatrical presentation with fire element and frozen components",
      image: specialImage,
      category: "Special",
      ingredients: ["Premium Vodka", "Blue Curaçao", "Fire Element"],
    },
    {
      name: "The Maharaja",
      description: "Royal Indian-inspired cocktail with saffron and cardamom",
      image: specialImage,
      category: "Special",
      ingredients: ["Gin", "Saffron", "Cardamom", "Rose Water"],
    },
  ];

  const filteredDrinks = activeCategory === "all"
    ? drinks
    : drinks.filter(drink => drink.category.toLowerCase() === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <span className="text-gold font-body text-sm uppercase tracking-widest">
            Discover Our Collection
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mt-3 mb-4">
            Our <span className="text-gradient-gold">Menu</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of handcrafted cocktails, refreshing mocktails, and signature special drinks.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border sticky top-[73px] bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-body text-sm uppercase tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? "btn-gold"
                    : "glass-card text-foreground hover:text-gold"
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Drinks Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDrinks.map((drink) => (
              <DrinkCard key={drink.name} {...drink} />
            ))}
          </div>
          {filteredDrinks.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No drinks found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Menu;
