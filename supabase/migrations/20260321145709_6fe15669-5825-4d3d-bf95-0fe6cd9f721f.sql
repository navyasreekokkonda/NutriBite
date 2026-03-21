-- Create food categories
CREATE TABLE public.food_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.food_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Food categories are viewable by everyone"
  ON public.food_categories FOR SELECT USING (true);

-- Create food items with nutritional data
CREATE TABLE public.food_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES public.food_categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 4.0,
  prep_time TEXT DEFAULT '30 min',
  is_veg BOOLEAN DEFAULT false,
  calories INTEGER DEFAULT 0,
  protein DECIMAL(5,1) DEFAULT 0,
  fats DECIMAL(5,1) DEFAULT 0,
  carbs DECIMAL(5,1) DEFAULT 0,
  fiber DECIMAL(5,1) DEFAULT 0,
  vitamins TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.food_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Food items are viewable by everyone"
  ON public.food_items FOR SELECT USING (true);

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Seed food categories
INSERT INTO public.food_categories (name, description) VALUES
  ('Burgers', 'Juicy handcrafted burgers'),
  ('Pizza', 'Wood-fired artisan pizzas'),
  ('Salads', 'Fresh & healthy salads'),
  ('Desserts', 'Sweet indulgences'),
  ('Asian', 'Flavors from the East'),
  ('Beverages', 'Refreshing drinks');

-- Seed food items
INSERT INTO public.food_items (name, description, price, rating, prep_time, is_veg, calories, protein, fats, carbs, fiber, vitamins, category_id)
SELECT 'Classic Smash Burger', 'Double patty with aged cheddar, caramelized onions & secret sauce', 12.99, 4.8, '15 min', false, 650, 35.0, 38.0, 42.0, 2.5, 'B12, Iron, Zinc', id FROM public.food_categories WHERE name = 'Burgers'
UNION ALL
SELECT 'Veggie Supreme Burger', 'Plant-based patty with avocado, sprouts & chipotle mayo', 11.99, 4.5, '12 min', true, 420, 18.0, 22.0, 48.0, 8.0, 'A, C, K, Folate', id FROM public.food_categories WHERE name = 'Burgers'
UNION ALL
SELECT 'Margherita Pizza', 'San Marzano tomatoes, fresh mozzarella, basil', 14.99, 4.7, '20 min', true, 850, 28.0, 32.0, 98.0, 4.0, 'A, C, Calcium', id FROM public.food_categories WHERE name = 'Pizza'
UNION ALL
SELECT 'BBQ Chicken Pizza', 'Smoky BBQ sauce, grilled chicken, red onions', 16.99, 4.6, '25 min', false, 920, 42.0, 35.0, 95.0, 3.0, 'B6, B12, Niacin', id FROM public.food_categories WHERE name = 'Pizza'
UNION ALL
SELECT 'Caesar Salad', 'Crisp romaine, parmesan, croutons, classic dressing', 9.99, 4.4, '10 min', true, 320, 12.0, 18.0, 28.0, 4.0, 'A, C, K, Folate', id FROM public.food_categories WHERE name = 'Salads'
UNION ALL
SELECT 'Grilled Chicken Bowl', 'Quinoa, grilled chicken, roasted veggies, tahini', 13.99, 4.9, '18 min', false, 480, 38.0, 16.0, 52.0, 7.0, 'B6, C, Iron, Magnesium', id FROM public.food_categories WHERE name = 'Salads'
UNION ALL
SELECT 'Chocolate Lava Cake', 'Warm molten chocolate cake with vanilla ice cream', 8.99, 4.8, '15 min', true, 580, 8.0, 28.0, 72.0, 3.0, 'Iron, Magnesium', id FROM public.food_categories WHERE name = 'Desserts'
UNION ALL
SELECT 'Tiramisu', 'Classic Italian coffee-soaked ladyfinger dessert', 7.99, 4.7, '5 min', true, 450, 6.0, 22.0, 55.0, 1.0, 'B2, Calcium', id FROM public.food_categories WHERE name = 'Desserts'
UNION ALL
SELECT 'Pad Thai', 'Rice noodles, shrimp, peanuts, tamarind sauce', 13.99, 4.6, '20 min', false, 550, 24.0, 18.0, 72.0, 3.0, 'B1, C, Manganese', id FROM public.food_categories WHERE name = 'Asian'
UNION ALL
SELECT 'Teriyaki Salmon Bowl', 'Glazed salmon, sushi rice, edamame, pickled ginger', 17.99, 4.9, '22 min', false, 620, 42.0, 22.0, 58.0, 5.0, 'D, B12, Omega-3, Selenium', id FROM public.food_categories WHERE name = 'Asian'
UNION ALL
SELECT 'Mango Smoothie', 'Fresh mango, yogurt, honey, ice', 5.99, 4.5, '5 min', true, 220, 6.0, 2.0, 48.0, 3.0, 'A, C, B6, Folate', id FROM public.food_categories WHERE name = 'Beverages'
UNION ALL
SELECT 'Iced Matcha Latte', 'Premium matcha, oat milk, light sweetener', 6.99, 4.4, '5 min', true, 180, 4.0, 5.0, 28.0, 2.0, 'A, C, K, Antioxidants', id FROM public.food_categories WHERE name = 'Beverages';
