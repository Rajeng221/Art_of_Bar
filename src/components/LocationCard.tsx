import { MapPin } from "lucide-react";

interface LocationCardProps {
  city: string;
  description: string;
}

const LocationCard = ({ city, description }: LocationCardProps) => {
  return (
    <div className="glass-card rounded-xl p-6 hover-lift group text-center">
      <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
        <MapPin className="w-8 h-8 text-gold" />
      </div>
      <h3 className="font-display text-2xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">
        {city}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default LocationCard;
