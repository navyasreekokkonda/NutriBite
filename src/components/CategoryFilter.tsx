import { cn } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
}

const categoryEmojis: Record<string, string> = {
  'Burgers': '🍔',
  'Pizza': '🍕',
  'Salads': '🥗',
  'Desserts': '🍰',
  'Asian': '🍜',
  'Beverages': '🥤',
};

const CategoryFilter = ({
  categories,
  selected,
  onSelect,
}: {
  categories: Category[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300',
          !selected
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        )}
      >
        🔥 All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={cn(
            'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300',
            selected === cat.id
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          )}
        >
          {categoryEmojis[cat.name] || '🍽️'} {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
