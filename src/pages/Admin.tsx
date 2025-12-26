import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  LayoutDashboard, 
  Wine, 
  GlassWater, 
  Sparkles, 
  Star, 
  MessageSquare,
  Plus,
  Trash2,
  Edit,
  Eye,
  LogOut,
  Menu as MenuIcon,
  X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import StarRating from "@/components/StarRating";

type Tab = "dashboard" | "cocktails" | "mocktails" | "specials" | "reviews" | "contacts";

interface Drink {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  category: string;
}

interface ReviewData {
  id: string;
  name: string;
  email: string;
  location: string;
  eventDate: string;
  staffService: number;
  drinkTaste: number;
  presentation: number;
  overallExperience: number;
  comments: string;
  createdAt: string;
}

const Admin = () => {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [isAddingDrink, setIsAddingDrink] = useState(false);
  const [newDrink, setNewDrink] = useState({ name: "", description: "", ingredients: "", category: "cocktail" });

  // Sample data
  const [drinks, setDrinks] = useState<Drink[]>([
    { id: "1", name: "Golden Hour", description: "Whiskey with honey and citrus", ingredients: ["Whiskey", "Honey", "Lemon"], category: "cocktail" },
    { id: "2", name: "Sunset Boulevard", description: "Tequila with orange and pomegranate", ingredients: ["Tequila", "Orange", "Pomegranate"], category: "cocktail" },
    { id: "3", name: "Tropical Paradise", description: "Exotic fruits with mint", ingredients: ["Mango", "Passion Fruit", "Mint"], category: "mocktail" },
    { id: "4", name: "Berry Bliss", description: "Mixed berries with lavender", ingredients: ["Berries", "Lavender", "Elderflower"], category: "mocktail" },
    { id: "5", name: "Smoky Enigma", description: "Signature smoke presentation", ingredients: ["Secret Blend", "Smoke"], category: "special" },
  ]);

  const [reviews] = useState<ReviewData[]>([
    { id: "1", name: "Rahul Sharma", email: "rahul@email.com", location: "Delhi", eventDate: "2024-12-10", staffService: 5, drinkTaste: 5, presentation: 4, overallExperience: 5, comments: "Amazing service! The bartenders were professional.", createdAt: "2024-12-11" },
    { id: "2", name: "Priya Verma", email: "priya@email.com", location: "Jaipur", eventDate: "2024-12-08", staffService: 4, drinkTaste: 5, presentation: 5, overallExperience: 5, comments: "Loved the mocktails. Perfect for our wedding.", createdAt: "2024-12-09" },
    { id: "3", name: "Amit Kumar", email: "amit@email.com", location: "Agra", eventDate: "2024-12-05", staffService: 5, drinkTaste: 4, presentation: 5, overallExperience: 4, comments: "Great presentation and friendly staff.", createdAt: "2024-12-06" },
  ]);

  const [contacts] = useState([
    { id: "1", name: "Neha Singh", email: "neha@email.com", phone: "+91 98765 43210", location: "Delhi", eventDate: "2024-12-25", message: "Looking for cocktail service for corporate event.", createdAt: "2024-12-15" },
    { id: "2", name: "Vikram Patel", email: "vikram@email.com", phone: "+91 87654 32109", location: "Jaipur", eventDate: "2025-01-15", message: "Wedding reception bar service needed.", createdAt: "2024-12-14" },
  ]);

  const tabs = [
    { id: "dashboard" as Tab, name: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "cocktails" as Tab, name: "Cocktails", icon: <Wine className="w-5 h-5" /> },
    { id: "mocktails" as Tab, name: "Mocktails", icon: <GlassWater className="w-5 h-5" /> },
    { id: "specials" as Tab, name: "Specials", icon: <Sparkles className="w-5 h-5" /> },
    { id: "reviews" as Tab, name: "Reviews", icon: <Star className="w-5 h-5" /> },
    { id: "contacts" as Tab, name: "Contacts", icon: <MessageSquare className="w-5 h-5" /> },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.email && loginData.password) {
      setIsAuthenticated(true);
      toast({ title: "Welcome back!", description: "You've successfully logged in." });
    }
  };

  const handleAddDrink = () => {
    if (!newDrink.name || !newDrink.description || !newDrink.ingredients) {
      toast({ title: "Error", description: "Please fill all fields", variant: "destructive" });
      return;
    }
    const drink: Drink = {
      id: Date.now().toString(),
      name: newDrink.name,
      description: newDrink.description,
      ingredients: newDrink.ingredients.split(",").map(i => i.trim()),
      category: newDrink.category,
    };
    setDrinks(prev => [...prev, drink]);
    setNewDrink({ name: "", description: "", ingredients: "", category: "cocktail" });
    setIsAddingDrink(false);
    toast({ title: "Success", description: "Drink added successfully!" });
  };

  const handleDeleteDrink = (id: string) => {
    setDrinks(prev => prev.filter(d => d.id !== id));
    toast({ title: "Deleted", description: "Drink removed successfully." });
  };

  const getFilteredDrinks = (category: string) => drinks.filter(d => d.category === category);

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((acc, r) => 
      acc + (r.staffService + r.drinkTaste + r.presentation + r.overallExperience) / 4, 0
    );
    return (total / reviews.length).toFixed(1);
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="glass-card rounded-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <Wine className="w-12 h-12 text-gold mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold text-foreground">Admin Login</h1>
            <p className="text-muted-foreground text-sm mt-2">Art of Bar Management Portal</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Email</label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                placeholder="admin@artofbar.in"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="btn-gold w-full py-4 rounded-xl font-body text-sm uppercase tracking-wider">
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link to="/" className="text-gold text-sm hover:underline">
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Content
  const renderDashboard = () => (
    <div className="space-y-8">
      <h2 className="font-display text-2xl font-bold text-foreground">Dashboard Overview</h2>
      
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <Wine className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Total Drinks</p>
              <p className="font-display text-2xl font-bold text-foreground">{drinks.length}</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <Star className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Avg Rating</p>
              <p className="font-display text-2xl font-bold text-foreground">{getAverageRating()}</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Reviews</p>
              <p className="font-display text-2xl font-bold text-foreground">{reviews.length}</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
              <Eye className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Inquiries</p>
              <p className="font-display text-2xl font-bold text-foreground">{contacts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="font-display text-xl font-bold text-foreground mb-4">Recent Reviews</h3>
        <div className="space-y-4">
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-secondary/50 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.location} • {review.eventDate}</p>
                </div>
                <StarRating rating={Math.round((review.staffService + review.drinkTaste + review.presentation + review.overallExperience) / 4)} readonly size="sm" />
              </div>
              <p className="text-sm text-muted-foreground">{review.comments}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Drinks Management
  const renderDrinks = (category: string, title: string) => {
    const filteredDrinks = getFilteredDrinks(category);
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
          <button
            onClick={() => {
              setNewDrink(prev => ({ ...prev, category }));
              setIsAddingDrink(true);
            }}
            className="btn-gold px-4 py-2 rounded-xl text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>

        {/* Add Drink Form */}
        {isAddingDrink && newDrink.category === category && (
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-display text-lg font-bold text-foreground mb-4">Add New Drink</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Drink Name"
                value={newDrink.name}
                onChange={(e) => setNewDrink(prev => ({ ...prev, name: e.target.value }))}
                className="bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold"
              />
              <input
                type="text"
                placeholder="Ingredients (comma separated)"
                value={newDrink.ingredients}
                onChange={(e) => setNewDrink(prev => ({ ...prev, ingredients: e.target.value }))}
                className="bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold"
              />
              <textarea
                placeholder="Description"
                value={newDrink.description}
                onChange={(e) => setNewDrink(prev => ({ ...prev, description: e.target.value }))}
                className="bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold md:col-span-2 resize-none"
                rows={2}
              />
            </div>
            <div className="flex gap-4 mt-4">
              <button onClick={handleAddDrink} className="btn-gold px-6 py-2 rounded-xl text-sm">
                Save Drink
              </button>
              <button
                onClick={() => setIsAddingDrink(false)}
                className="glass-card px-6 py-2 rounded-xl text-sm text-foreground hover:text-gold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Drinks List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDrinks.map((drink) => (
            <div key={drink.id} className="glass-card rounded-xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{drink.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{drink.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {drink.ingredients.map((ing, i) => (
                      <span key={i} className="text-xs bg-gold/10 text-gold px-2 py-1 rounded">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteDrink(drink.id)}
                  className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredDrinks.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No drinks in this category yet. Add your first one!
          </div>
        )}
      </div>
    );
  };

  // Reviews
  const renderReviews = () => (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">Customer Reviews</h2>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="glass-card rounded-xl p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{review.name}</h3>
                <p className="text-sm text-muted-foreground">{review.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {review.location} • Event: {review.eventDate}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Submitted: {review.createdAt}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Staff Service</p>
                <StarRating rating={review.staffService} readonly size="sm" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Drink Quality</p>
                <StarRating rating={review.drinkTaste} readonly size="sm" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Presentation</p>
                <StarRating rating={review.presentation} readonly size="sm" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Overall</p>
                <StarRating rating={review.overallExperience} readonly size="sm" />
              </div>
            </div>

            {review.comments && (
              <div className="bg-secondary/50 rounded-xl p-4">
                <p className="text-sm text-foreground">"{review.comments}"</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // Contacts
  const renderContacts = () => (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">Contact Inquiries</h2>
      <div className="space-y-4">
        {contacts.map((contact) => (
          <div key={contact.id} className="glass-card rounded-xl p-6">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{contact.name}</h3>
                <p className="text-sm text-muted-foreground">{contact.email} • {contact.phone}</p>
                <p className="text-xs text-gold mt-1">
                  {contact.location} • Event Date: {contact.eventDate}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">Received: {contact.createdAt}</p>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <p className="text-sm text-foreground">{contact.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-3">
            <Wine className="w-8 h-8 text-gold" />
            <span className="font-display text-xl font-bold text-gradient-gold">Art of Bar</span>
          </Link>
        </div>
        <nav className="p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "bg-gold/10 text-gold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {tab.icon}
              <span className="font-body text-sm">{tab.name}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-body text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-40 lg:hidden bg-card border-b border-border p-4 flex items-center justify-between">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-foreground">
          {sidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
        <span className="font-display text-lg font-bold text-gradient-gold">Art of Bar</span>
        <div className="w-6" />
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-charcoal/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-20 lg:pt-0">
        <div className="p-6 lg:p-8">
          {activeTab === "dashboard" && renderDashboard()}
          {activeTab === "cocktails" && renderDrinks("cocktail", "Cocktails")}
          {activeTab === "mocktails" && renderDrinks("mocktail", "Mocktails")}
          {activeTab === "specials" && renderDrinks("special", "Special Drinks")}
          {activeTab === "reviews" && renderReviews()}
          {activeTab === "contacts" && renderContacts()}
        </div>
      </main>
    </div>
  );
};

export default Admin;
