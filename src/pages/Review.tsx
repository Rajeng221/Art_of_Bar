import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarRating from "@/components/StarRating";

const Review = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventDate: "",
    location: "",
    staffService: 0,
    drinkTaste: 0,
    presentation: 0,
    overallExperience: 0,
    comments: "",
  });

  const ratingCategories = [
    { key: "staffService", label: "Staff Service", description: "Professionalism and friendliness of our bartenders" },
    { key: "drinkTaste", label: "Drink Quality", description: "Taste and quality of the beverages served" },
    { key: "presentation", label: "Presentation", description: "Visual appeal and creativity in drink presentation" },
    { key: "overallExperience", label: "Overall Experience", description: "Your overall satisfaction with our service" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate ratings
    const hasAllRatings = 
      formData.staffService > 0 &&
      formData.drinkTaste > 0 &&
      formData.presentation > 0 &&
      formData.overallExperience > 0;
    
    if (!hasAllRatings) {
      toast({
        title: "Please rate all categories",
        description: "We need your feedback in all areas to improve.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Thank You!",
      description: "Your review has been submitted successfully.",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRatingChange = (key: string, rating: number) => {
    setFormData(prev => ({ ...prev, [key]: rating }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-32 pb-24 min-h-screen flex items-center">
          <div className="container mx-auto px-4 text-center">
            <div className="glass-card rounded-2xl p-12 max-w-lg mx-auto">
              <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Thank You!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your feedback helps us improve and serve you better. We truly appreciate your time.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    eventDate: "",
                    location: "",
                    staffService: 0,
                    drinkTaste: 0,
                    presentation: 0,
                    overallExperience: 0,
                    comments: "",
                  });
                }}
                className="btn-gold px-8 py-3 rounded-xl font-body text-sm uppercase tracking-wider"
              >
                Submit Another Review
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <span className="text-gold font-body text-sm uppercase tracking-widest">
            Your Feedback Matters
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mt-3 mb-4">
            Rate <span className="text-gradient-gold">Our Service</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Help us serve you better by sharing your experience. Your honest feedback is invaluable to us.
          </p>
        </div>
      </section>

      {/* Review Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
            {/* Basic Info */}
            <div className="mb-10">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Your Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Event Location *
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">Select a city</option>
                    <option value="delhi">Delhi</option>
                    <option value="agra">Agra</option>
                    <option value="jaipur">Jaipur</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Ratings */}
            <div className="mb-10">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Rate Your Experience
              </h3>
              <div className="space-y-6">
                {ratingCategories.map((cat) => (
                  <div
                    key={cat.key}
                    className="bg-secondary/50 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-display text-lg font-semibold text-foreground">
                        {cat.label}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>
                    <StarRating
                      rating={formData[cat.key as keyof typeof formData] as number}
                      onRatingChange={(rating) => handleRatingChange(cat.key, rating)}
                      size="lg"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div className="mb-8">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">
                Additional Comments
              </h3>
              <textarea
                name="comments"
                value={formData.comments}
                onChange={handleChange}
                rows={4}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
                placeholder="Share your experience, suggestions, or any feedback..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gold w-full px-8 py-4 rounded-xl font-body text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  Submit Review
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Review;
