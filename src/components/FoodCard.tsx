import { useState } from 'react';
import { Star, Clock, Leaf, X } from 'lucide-react';
import NutrientBadge from './NutrientBadge';
import { cn } from '@/lib/utils';

interface FoodItem {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price: number;
  rating: number | null;
  prep_time: string | null;
  is_veg: boolean | null;
  calories: number | null;
  protein: number | null;
  fats: number | null;
  carbs: number | null;
  fiber: number | null;
  vitamins: string | null;
}

// Map food names to placeholder images from unsplash
const foodImages: Record<string, string> = {
  'Classic Smash Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',
  'Veggie Supreme Burger': 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=600&h=400&fit=crop',
  'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop',
  'BBQ Chicken Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
  'Caesar Salad': 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop',
  'Grilled Chicken Bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
  'Chocolate Lava Cake': 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop',
  'Tiramisu': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop',
  'Pad Thai': 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=400&fit=crop',
  'Teriyaki Salmon Bowl': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop',
  'Mango Smoothie': 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&h=400&fit=crop',
  'Iced Matcha Latte': 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&h=400&fit=crop',
};

const FoodCard = ({ item }: { item: FoodItem }) => {
  const [showNutrients, setShowNutrients] = useState(false);
  const imageUrl = item.image_url || foodImages[item.name] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';

  return (
    <div className="group relative">
      <div
        className={cn(
          'relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500',
          'bg-card border border-border hover:border-primary/30',
          'hover:shadow-[0_0_30px_hsl(24,100%,50%,0.1)]',
          showNutrients && 'ring-2 ring-primary/50'
        )}
        onClick={() => setShowNutrients(!showNutrients)}
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          
          {/* Veg badge */}
          {item.is_veg && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-accent/90 backdrop-blur-sm text-accent-foreground px-2 py-1 rounded-full text-xs font-semibold">
              <Leaf className="w-3 h-3" />
              Veg
            </div>
          )}

          {/* Click hint */}
          <div className="absolute top-3 right-3 bg-card/80 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Tap for nutrition
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-display font-bold text-foreground text-lg leading-tight">{item.name}</h3>
            <span className="text-primary font-display font-bold text-lg">${item.price}</span>
          </div>
          
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.description}</p>

          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-nutrient-carbs">
              <Star className="w-4 h-4 fill-current" />
              {item.rating}
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              {item.prep_time}
            </span>
            <span className="text-primary font-semibold text-xs uppercase tracking-wider">
              {item.calories} cal
            </span>
          </div>
        </div>

        {/* Nutrient overlay */}
        <div className={cn(
          'absolute inset-0 bg-card/95 backdrop-blur-md flex flex-col justify-center p-5 transition-all duration-500',
          showNutrients ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        )}>
          <button
            onClick={(e) => { e.stopPropagation(); setShowNutrients(false); }}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h4 className="font-display font-bold text-foreground text-lg mb-1">{item.name}</h4>
          <p className="text-muted-foreground text-xs mb-4">Nutritional Information per serving</p>

          <div className="grid grid-cols-3 gap-2">
            <NutrientBadge label="Calories" value={String(item.calories || 0)} color="calories" unit=" kcal" />
            <NutrientBadge label="Protein" value={String(item.protein || 0)} color="protein" />
            <NutrientBadge label="Fats" value={String(item.fats || 0)} color="fats" />
            <NutrientBadge label="Carbs" value={String(item.carbs || 0)} color="carbs" />
            <NutrientBadge label="Fiber" value={String(item.fiber || 0)} color="fiber" />
            <NutrientBadge label="Vitamins" value={item.vitamins || '-'} color="vitamins" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
