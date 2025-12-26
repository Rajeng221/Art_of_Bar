interface DrinkCardProps {
  name: string;
  description: string;
  image: string;
  category: string;
  ingredients?: string[];
}

const DrinkCard = ({ name, description, image, category, ingredients }: DrinkCardProps) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden hover-lift group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-gold/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-body uppercase tracking-wider">
            {category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
          {description}
        </p>
        {ingredients && ingredients.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {ingredients.slice(0, 3).map((ing, i) => (
              <span
                key={i}
                className="text-xs text-gold/80 bg-gold/10 px-2 py-1 rounded"
              >
                {ing}
              </span>
            ))}
            {ingredients.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{ingredients.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DrinkCard;
