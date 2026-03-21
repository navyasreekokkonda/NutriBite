import { cn } from '@/lib/utils';

interface NutrientBadgeProps {
  label: string;
  value: string;
  color: 'calories' | 'protein' | 'fats' | 'carbs' | 'vitamins' | 'fiber';
  unit?: string;
}

const colorMap = {
  calories: 'bg-nutrient-calories/20 text-nutrient-calories border-nutrient-calories/30',
  protein: 'bg-nutrient-protein/20 text-nutrient-protein border-nutrient-protein/30',
  fats: 'bg-nutrient-fats/20 text-nutrient-fats border-nutrient-fats/30',
  carbs: 'bg-nutrient-carbs/20 text-nutrient-carbs border-nutrient-carbs/30',
  vitamins: 'bg-nutrient-vitamins/20 text-nutrient-vitamins border-nutrient-vitamins/30',
  fiber: 'bg-nutrient-fiber/20 text-nutrient-fiber border-nutrient-fiber/30',
};

const NutrientBadge = ({ label, value, color, unit = 'g' }: NutrientBadgeProps) => {
  return (
    <div className={cn(
      'flex flex-col items-center px-3 py-2 rounded-xl border transition-all duration-300 hover:scale-105',
      colorMap[color]
    )}>
      <span className="text-xs font-medium uppercase tracking-wider opacity-80">{label}</span>
      <span className="text-lg font-display font-bold">{value}{label !== 'Vitamins' ? unit : ''}</span>
    </div>
  );
};

export default NutrientBadge;
