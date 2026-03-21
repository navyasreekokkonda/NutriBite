import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import FoodCard from '@/components/FoodCard';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Utensils, BarChart3, Shield } from 'lucide-react';
import foodSpread from '@/assets/food-spread.jpg';

const Index = () => {
  const { data: popularItems = [] } = useQuery({
    queryKey: ['popular-items'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('food_items')
        .select('*')
        .order('rating', { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  const features = [
    { icon: Utensils, title: 'Curated Menu', desc: 'Handpicked dishes from top cuisines worldwide' },
    { icon: BarChart3, title: 'Nutrition Labels', desc: 'Complete breakdown of calories, protein, fats & more' },
    { icon: Shield, title: 'Quality Assured', desc: 'Every ingredient verified for freshness and safety' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      {/* Features */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 text-center animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-foreground text-xl mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular dishes */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-foreground mb-2">
                Most <span className="text-gradient">Popular</span>
              </h2>
              <p className="text-muted-foreground">Top-rated dishes our community loves</p>
            </div>
            <Link to="/menu">
              <Button variant="ghost" className="text-primary font-semibold">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularItems.map((item, i) => (
              <div key={item.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <FoodCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={foodSpread} alt="Food collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-4">
            Ready to eat <span className="text-gradient">smarter</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
            Join thousands who track nutrition with every meal they order.
          </p>
          <Link to="/auth">
            <Button className="h-14 px-10 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © 2026 NutriFood. Eat smart, live better.
        </div>
      </footer>
    </div>
  );
};

export default Index;
