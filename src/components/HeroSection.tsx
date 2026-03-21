import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Flame, Zap } from 'lucide-react';
import heroBurger from '@/assets/hero-burger.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBurger} alt="Delicious food" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6 animate-fade-up">
            <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold">
              <Flame className="w-4 h-4" />
              Trending Now
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground mb-6 leading-[1.1] animate-fade-up"
            style={{ animationDelay: '0.1s' }}>
            Know What <br />
            <span className="text-gradient">You Eat.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg animate-fade-up"
            style={{ animationDelay: '0.2s' }}>
            Every dish comes with detailed nutritional labels — calories, protein, fats, carbs, vitamins & more. Eat smart, eat right.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/menu">
              <Button className="h-14 px-8 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 animate-pulse-glow">
                <span className="flex items-center gap-2">
                  Explore Menu
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline" className="h-14 px-8 text-base font-bold border-border text-foreground hover:bg-secondary">
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Get Started Free
                </span>
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {[
              { value: '500+', label: 'Dishes' },
              { value: '50k+', label: 'Users' },
              { value: '4.9', label: 'Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-display font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
