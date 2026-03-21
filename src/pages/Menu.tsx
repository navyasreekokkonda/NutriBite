import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import Navbar from '@/components/Navbar';
import FoodCard from '@/components/FoodCard';
import CategoryFilter from '@/components/CategoryFilter';
import { Loader2 } from 'lucide-react';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ['food-categories'],
    queryFn: async () => {
      const { data, error } = await supabase.from('food_categories').select('*');
      if (error) throw error;
      return data;
    },
  });

  const { data: foodItems = [], isLoading } = useQuery({
    queryKey: ['food-items', selectedCategory],
    queryFn: async () => {
      let query = supabase.from('food_items').select('*');
      if (selectedCategory) {
        query = query.eq('category_id', selectedCategory);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-2">
            Our <span className="text-gradient">Menu</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Click on any dish to reveal its complete nutritional breakdown
          </p>
        </div>

        <div className="mb-8">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {foodItems.map((item, i) => (
              <div key={item.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <FoodCard item={item} />
              </div>
            ))}
          </div>
        )}

        {!isLoading && foodItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No items found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
