export interface FoodItem {
  name: string;
  cal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  emoji: string;
  time: string;
  tags: string[];
}

export interface GoalInfoType {
  icon: string;
  desc: string;
  color: string;
}

export interface MealPlan {
  breakfast: FoodItem;
  lunch: FoodItem;
  dinner: FoodItem;
  snack1: FoodItem;
  snack2: FoodItem;
}

export interface UserProfile {
  name: string;
  age: string;
  weight: string;
  height: string;
  goal: string;
  diet: string;
  activity: string;
  gender: string;
}

export const FOODS: Record<string, Record<string, FoodItem[]>> = {
  "Weight Loss": {
    breakfast: [
      { name: "Greek Yogurt Parfait", cal: 320, protein: 22, carbs: 38, fat: 8, fiber: 4, emoji: "🥣", time: "5 min", tags: ["High Protein", "Low Fat"] },
      { name: "Veggie Omelette", cal: 280, protein: 18, carbs: 6, fat: 18, fiber: 2, emoji: "🍳", time: "10 min", tags: ["Keto-Friendly", "Low Carb"] },
      { name: "Overnight Oats", cal: 350, protein: 14, carbs: 52, fat: 9, fiber: 7, emoji: "🌾", time: "5 min", tags: ["High Fiber", "Meal Prep"] },
      { name: "Spinach Egg White Scramble", cal: 220, protein: 24, carbs: 5, fat: 10, fiber: 2, emoji: "🥬", time: "8 min", tags: ["Very Low Cal", "High Protein"] },
      { name: "Chia Berry Smoothie Bowl", cal: 290, protein: 12, carbs: 42, fat: 9, fiber: 11, emoji: "🫐", time: "5 min", tags: ["High Fiber", "Antioxidants"] },
    ],
    lunch: [
      { name: "Grilled Chicken Salad", cal: 420, protein: 38, carbs: 22, fat: 14, fiber: 5, emoji: "🥗", time: "15 min", tags: ["High Protein", "Low Carb"] },
      { name: "Turkey Lettuce Wraps", cal: 360, protein: 32, carbs: 18, fat: 12, fiber: 3, emoji: "🥬", time: "10 min", tags: ["Low Carb", "Fresh"] },
      { name: "Quinoa Buddha Bowl", cal: 480, protein: 20, carbs: 58, fat: 16, fiber: 8, emoji: "🍱", time: "20 min", tags: ["High Fiber", "Balanced"] },
      { name: "Tuna Avocado Lettuce Cups", cal: 380, protein: 34, carbs: 10, fat: 22, fiber: 4, emoji: "🥑", time: "8 min", tags: ["Omega-3", "Keto-Friendly"] },
      { name: "Lemon Herb Chicken Soup", cal: 340, protein: 30, carbs: 24, fat: 10, fiber: 4, emoji: "🍲", time: "25 min", tags: ["Anti-Inflammatory", "Warming"] },
    ],
    dinner: [
      { name: "Baked Salmon + Broccoli", cal: 520, protein: 44, carbs: 18, fat: 26, fiber: 5, emoji: "🐟", time: "25 min", tags: ["Omega-3", "Low Carb"] },
      { name: "Zucchini Noodles + Turkey", cal: 440, protein: 36, carbs: 22, fat: 18, fiber: 4, emoji: "🍝", time: "20 min", tags: ["Low Carb", "High Protein"] },
      { name: "Cauliflower Fried Rice", cal: 390, protein: 28, carbs: 32, fat: 14, fiber: 6, emoji: "🥦", time: "20 min", tags: ["Low Carb", "High Fiber"] },
      { name: "Grilled White Fish + Asparagus", cal: 360, protein: 42, carbs: 12, fat: 12, fiber: 4, emoji: "🌿", time: "20 min", tags: ["Very Lean", "Keto-Friendly"] },
      { name: "Turkey Meatball Zoodles", cal: 420, protein: 38, carbs: 18, fat: 20, fiber: 4, emoji: "🍜", time: "25 min", tags: ["Low Carb", "Comfort Food"] },
    ],
    snacks: [
      { name: "Apple + Almond Butter", cal: 180, protein: 4, carbs: 22, fat: 9, fiber: 4, emoji: "🍎", time: "2 min", tags: ["Fiber", "Healthy Fat"] },
      { name: "Hummus + Veggie Sticks", cal: 150, protein: 6, carbs: 18, fat: 7, fiber: 4, emoji: "🥕", time: "5 min", tags: ["Plant-Based", "Fiber"] },
      { name: "Hard Boiled Eggs", cal: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, emoji: "🥚", time: "10 min", tags: ["Portable", "High Protein"] },
      { name: "Edamame (Steamed)", cal: 120, protein: 11, carbs: 9, fat: 5, fiber: 4, emoji: "🟢", time: "5 min", tags: ["Plant Protein", "Fiber"] },
    ],
  },
  "Muscle Gain": {
    breakfast: [
      { name: "Protein Pancakes", cal: 520, protein: 38, carbs: 52, fat: 12, fiber: 3, emoji: "🥞", time: "15 min", tags: ["High Protein", "Pre-Workout"] },
      { name: "Egg & Sweet Potato Bowl", cal: 580, protein: 32, carbs: 62, fat: 18, fiber: 6, emoji: "🍠", time: "20 min", tags: ["Complex Carbs", "Balanced"] },
      { name: "Smoothie Bowl + Granola", cal: 620, protein: 28, carbs: 78, fat: 16, fiber: 7, emoji: "🍓", time: "10 min", tags: ["Energy Dense", "Antioxidants"] },
      { name: "4-Egg Omelette + Whole Toast", cal: 560, protein: 36, carbs: 40, fat: 22, fiber: 3, emoji: "🍳", time: "12 min", tags: ["Classic Bulk", "Filling"] },
      { name: "Oatmeal Protein Bowl", cal: 540, protein: 34, carbs: 66, fat: 12, fiber: 8, emoji: "🌾", time: "10 min", tags: ["Slow Release", "High Fiber"] },
    ],
    lunch: [
      { name: "Chicken Rice Power Bowl", cal: 680, protein: 52, carbs: 72, fat: 14, fiber: 5, emoji: "🍗", time: "25 min", tags: ["Classic Bulk", "High Protein"] },
      { name: "Tuna Pasta Salad", cal: 640, protein: 44, carbs: 66, fat: 16, fiber: 4, emoji: "🍝", time: "20 min", tags: ["Balanced Macro", "Omega-3"] },
      { name: "Lean Beef Stir Fry", cal: 720, protein: 48, carbs: 62, fat: 22, fiber: 4, emoji: "🥩", time: "25 min", tags: ["Iron Rich", "Energy Dense"] },
      { name: "Turkey & Avocado Sandwich", cal: 660, protein: 42, carbs: 58, fat: 22, fiber: 6, emoji: "🥪", time: "10 min", tags: ["Quick", "Balanced"] },
      { name: "Salmon Grain Bowl", cal: 700, protein: 46, carbs: 68, fat: 24, fiber: 7, emoji: "🐟", time: "20 min", tags: ["Omega-3", "Anti-Inflammatory"] },
    ],
    dinner: [
      { name: "Steak + Sweet Potato", cal: 780, protein: 56, carbs: 58, fat: 26, fiber: 6, emoji: "🥩", time: "30 min", tags: ["Iron Rich", "Post-Workout"] },
      { name: "Salmon + Brown Rice", cal: 720, protein: 48, carbs: 64, fat: 24, fiber: 5, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Classic"] },
      { name: "Chicken Curry + Quinoa", cal: 760, protein: 52, carbs: 68, fat: 22, fiber: 7, emoji: "🍛", time: "35 min", tags: ["Anti-Inflammatory", "Protein Rich"] },
      { name: "Ground Turkey Pasta Bake", cal: 800, protein: 54, carbs: 76, fat: 20, fiber: 5, emoji: "🍝", time: "35 min", tags: ["Comfort Bulk", "Easy Prep"] },
      { name: "Chicken Stir Fry + Noodles", cal: 740, protein: 50, carbs: 70, fat: 20, fiber: 4, emoji: "🥢", time: "20 min", tags: ["Quick", "High Protein"] },
    ],
    snacks: [
      { name: "Cottage Cheese + Berries", cal: 220, protein: 18, carbs: 22, fat: 4, fiber: 2, emoji: "🫐", time: "2 min", tags: ["Casein", "Pre-Sleep"] },
      { name: "Protein Shake + Banana", cal: 280, protein: 26, carbs: 36, fat: 5, fiber: 3, emoji: "🍌", time: "5 min", tags: ["Post-Workout", "Fast Absorb"] },
      { name: "Peanut Butter Rice Cakes", cal: 240, protein: 8, carbs: 28, fat: 12, fiber: 2, emoji: "🍘", time: "2 min", tags: ["Quick Energy", "Easy"] },
      { name: "Tuna + Crackers", cal: 200, protein: 22, carbs: 14, fat: 6, fiber: 1, emoji: "🐟", time: "3 min", tags: ["High Protein", "Portable"] },
    ],
  },
  "Maintenance": {
    breakfast: [
      { name: "Avocado Toast + Egg", cal: 420, protein: 18, carbs: 42, fat: 22, fiber: 7, emoji: "🥑", time: "10 min", tags: ["Balanced", "Healthy Fat"] },
      { name: "Fruit Salad + Yogurt", cal: 380, protein: 14, carbs: 58, fat: 8, fiber: 5, emoji: "🍇", time: "5 min", tags: ["Refreshing", "Vitamins"] },
      { name: "Whole Grain Porridge", cal: 400, protein: 12, carbs: 68, fat: 9, fiber: 8, emoji: "🫙", time: "10 min", tags: ["Slow Release", "High Fiber"] },
      { name: "Veggie Frittata Slice", cal: 360, protein: 20, carbs: 28, fat: 18, fiber: 3, emoji: "🥘", time: "5 min", tags: ["Meal Prep", "Balanced"] },
    ],
    lunch: [
      { name: "Mediterranean Wrap", cal: 560, protein: 28, carbs: 54, fat: 22, fiber: 5, emoji: "🫔", time: "15 min", tags: ["Heart Healthy", "Balanced"] },
      { name: "Lentil Soup + Bread", cal: 480, protein: 22, carbs: 72, fat: 10, fiber: 12, emoji: "🍲", time: "30 min", tags: ["Plant-Based", "Iron Rich"] },
      { name: "Grilled Veggie Panini", cal: 520, protein: 20, carbs: 62, fat: 18, fiber: 5, emoji: "🥪", time: "15 min", tags: ["Vegetarian", "Filling"] },
      { name: "Soba Noodle Salad", cal: 500, protein: 18, carbs: 66, fat: 14, fiber: 6, emoji: "🍜", time: "15 min", tags: ["Japanese", "Light"] },
    ],
    dinner: [
      { name: "Pasta Primavera", cal: 580, protein: 22, carbs: 82, fat: 16, fiber: 7, emoji: "🍝", time: "25 min", tags: ["Vegetarian", "Comforting"] },
      { name: "Grilled Chicken Tacos", cal: 620, protein: 36, carbs: 64, fat: 20, fiber: 5, emoji: "🌮", time: "20 min", tags: ["Mexican", "Balanced"] },
      { name: "Vegetable Curry + Rice", cal: 560, protein: 18, carbs: 78, fat: 16, fiber: 9, emoji: "🍛", time: "30 min", tags: ["Vegan", "Anti-Inflammatory"] },
      { name: "Baked Cod + Roast Veg", cal: 500, protein: 38, carbs: 44, fat: 14, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Light", "Omega-3"] },
    ],
    snacks: [
      { name: "Mixed Nuts + Dried Fruit", cal: 200, protein: 6, carbs: 22, fat: 12, fiber: 3, emoji: "🥜", time: "1 min", tags: ["Portable", "Energy"] },
      { name: "Dark Chocolate + Berries", cal: 180, protein: 3, carbs: 26, fat: 9, fiber: 3, emoji: "🍫", time: "1 min", tags: ["Antioxidants", "Treat"] },
      { name: "Cheese + Whole Grain Crackers", cal: 210, protein: 8, carbs: 20, fat: 12, fiber: 2, emoji: "🧀", time: "2 min", tags: ["Calcium", "Satisfying"] },
    ],
  },
  "Diabetes Management": {
    breakfast: [
      { name: "Egg White Omelette", cal: 240, protein: 20, carbs: 8, fat: 12, fiber: 2, emoji: "🍳", time: "10 min", tags: ["Low GI", "High Protein"] },
      { name: "Chia Seed Pudding", cal: 280, protein: 12, carbs: 28, fat: 14, fiber: 10, emoji: "🫙", time: "5 min", tags: ["Low GI", "High Fiber"] },
      { name: "Spinach Smoothie", cal: 260, protein: 14, carbs: 30, fat: 8, fiber: 5, emoji: "🥬", time: "5 min", tags: ["Low GI", "Nutrient Dense"] },
      { name: "Steel-Cut Oats + Cinnamon", cal: 290, protein: 10, carbs: 44, fat: 6, fiber: 8, emoji: "🌾", time: "15 min", tags: ["Low GI", "Blood Sugar"] },
    ],
    lunch: [
      { name: "Grilled Fish Salad", cal: 380, protein: 36, carbs: 18, fat: 14, fiber: 5, emoji: "🐟", time: "15 min", tags: ["Low GI", "Omega-3"] },
      { name: "Chickpea & Veg Soup", cal: 340, protein: 18, carbs: 42, fat: 8, fiber: 10, emoji: "🍲", time: "25 min", tags: ["Low GI", "High Fiber"] },
      { name: "Turkey & Avocado Bowl", cal: 420, protein: 32, carbs: 28, fat: 20, fiber: 8, emoji: "🥑", time: "10 min", tags: ["Low Carb", "Healthy Fat"] },
      { name: "Barley Vegetable Bowl", cal: 360, protein: 14, carbs: 52, fat: 8, fiber: 12, emoji: "🌾", time: "20 min", tags: ["Very Low GI", "Heart Healthy"] },
    ],
    dinner: [
      { name: "Steamed Cod + Broccoli", cal: 380, protein: 42, carbs: 16, fat: 12, fiber: 5, emoji: "🥦", time: "20 min", tags: ["Low GI", "Very Lean"] },
      { name: "Tofu Stir Fry + Cauliflower Rice", cal: 360, protein: 24, carbs: 28, fat: 14, fiber: 7, emoji: "🥢", time: "20 min", tags: ["Low GI", "Plant-Based"] },
      { name: "Baked Chicken + Asparagus", cal: 420, protein: 44, carbs: 14, fat: 16, fiber: 4, emoji: "🌿", time: "30 min", tags: ["Low Carb", "High Protein"] },
      { name: "Lentil Dal + Spinach", cal: 400, protein: 22, carbs: 48, fat: 10, fiber: 14, emoji: "🍛", time: "30 min", tags: ["Very Low GI", "Iron Rich"] },
    ],
    snacks: [
      { name: "Celery + Almond Butter", cal: 130, protein: 4, carbs: 8, fat: 10, fiber: 2, emoji: "🥜", time: "2 min", tags: ["Low GI", "Healthy Fat"] },
      { name: "Hard Boiled Eggs", cal: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, emoji: "🥚", time: "10 min", tags: ["Zero Carb", "Portable"] },
      { name: "Walnuts + Cucumber Slices", cal: 150, protein: 4, carbs: 6, fat: 13, fiber: 2, emoji: "🥒", time: "3 min", tags: ["Anti-Inflammatory", "Low GI"] },
    ],
  },
  "Heart Health": {
    breakfast: [
      { name: "Oatmeal + Flaxseed + Berries", cal: 380, protein: 12, carbs: 58, fat: 12, fiber: 10, emoji: "🫙", time: "10 min", tags: ["Heart Healthy", "Omega-3"] },
      { name: "Smoked Salmon Rye Toast", cal: 360, protein: 22, carbs: 34, fat: 14, fiber: 4, emoji: "🐟", time: "5 min", tags: ["Omega-3", "Heart Healthy"] },
      { name: "Walnut Banana Smoothie", cal: 340, protein: 10, carbs: 48, fat: 14, fiber: 5, emoji: "🥛", time: "5 min", tags: ["Omega-3", "Potassium"] },
      { name: "Avocado + Tomato Toast", cal: 360, protein: 10, carbs: 40, fat: 18, fiber: 9, emoji: "🥑", time: "8 min", tags: ["Monounsaturated Fat", "Lycopene"] },
    ],
    lunch: [
      { name: "Mediterranean Tuna Bowl", cal: 480, protein: 38, carbs: 38, fat: 18, fiber: 7, emoji: "🥗", time: "10 min", tags: ["Heart Healthy", "Omega-3"] },
      { name: "Lentil & Spinach Stew", cal: 420, protein: 22, carbs: 54, fat: 8, fiber: 14, emoji: "🍲", time: "30 min", tags: ["Plant-Based", "Iron Rich"] },
      { name: "Grilled Sardine Salad", cal: 400, protein: 34, carbs: 18, fat: 20, fiber: 5, emoji: "🐟", time: "10 min", tags: ["Very High Omega-3", "Calcium"] },
      { name: "Whole Grain Veggie Wrap", cal: 460, protein: 18, carbs: 58, fat: 14, fiber: 9, emoji: "🫔", time: "10 min", tags: ["Fiber Rich", "Low Sat Fat"] },
    ],
    dinner: [
      { name: "Baked Salmon + Quinoa", cal: 580, protein: 44, carbs: 48, fat: 22, fiber: 6, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Complete Protein"] },
      { name: "Garlic Shrimp + Vegetables", cal: 420, protein: 38, carbs: 28, fat: 14, fiber: 6, emoji: "🦐", time: "20 min", tags: ["Low Fat", "Heart Healthy"] },
      { name: "Chickpea Tomato Bake", cal: 460, protein: 20, carbs: 58, fat: 12, fiber: 12, emoji: "🍅", time: "35 min", tags: ["Plant-Based", "Lycopene"] },
      { name: "Trout + Roasted Beets", cal: 500, protein: 40, carbs: 36, fat: 18, fiber: 7, emoji: "🌿", time: "35 min", tags: ["Omega-3", "Nitrates"] },
    ],
    snacks: [
      { name: "Walnuts + Dark Chocolate", cal: 200, protein: 5, carbs: 14, fat: 15, fiber: 3, emoji: "🍫", time: "1 min", tags: ["Omega-3", "Antioxidants"] },
      { name: "Pomegranate Seeds", cal: 130, protein: 2, carbs: 28, fat: 2, fiber: 4, emoji: "🔴", time: "2 min", tags: ["Antioxidants", "Blood Pressure"] },
      { name: "Flaxseed Crackers + Hummus", cal: 160, protein: 6, carbs: 16, fat: 9, fiber: 5, emoji: "🟤", time: "2 min", tags: ["Omega-3", "Plant Protein"] },
    ],
  },
  "Plant-Based Performance": {
    breakfast: [
      { name: "Tofu Scramble + Toast", cal: 440, protein: 26, carbs: 44, fat: 16, fiber: 6, emoji: "🥬", time: "15 min", tags: ["Vegan", "Complete Protein"] },
      { name: "Hemp Seed Smoothie Bowl", cal: 480, protein: 24, carbs: 58, fat: 18, fiber: 8, emoji: "🍓", time: "10 min", tags: ["Vegan", "Omega-3"] },
      { name: "Tempeh Breakfast Wrap", cal: 520, protein: 30, carbs: 52, fat: 18, fiber: 7, emoji: "🌯", time: "15 min", tags: ["Fermented", "Probiotic"] },
      { name: "Pea Protein Oatmeal", cal: 460, protein: 28, carbs: 60, fat: 10, fiber: 9, emoji: "🌾", time: "10 min", tags: ["Plant Protein", "Fiber"] },
    ],
    lunch: [
      { name: "Chickpea Buddha Bowl", cal: 560, protein: 24, carbs: 72, fat: 16, fiber: 14, emoji: "🍱", time: "20 min", tags: ["Vegan", "Complete"] },
      { name: "Tempeh Rice Bowl", cal: 600, protein: 32, carbs: 68, fat: 18, fiber: 8, emoji: "🥢", time: "25 min", tags: ["Fermented", "High Protein"] },
      { name: "Black Bean Tacos", cal: 540, protein: 22, carbs: 76, fat: 14, fiber: 14, emoji: "🌮", time: "15 min", tags: ["Vegan", "Iron Rich"] },
      { name: "Quinoa Edamame Salad", cal: 520, protein: 26, carbs: 62, fat: 14, fiber: 10, emoji: "🥗", time: "15 min", tags: ["Complete Protein", "Vegan"] },
    ],
    dinner: [
      { name: "Lentil Bolognese + Pasta", cal: 580, protein: 28, carbs: 84, fat: 12, fiber: 14, emoji: "🍝", time: "35 min", tags: ["Iron Rich", "High Fiber"] },
      { name: "Seitan Stir Fry + Rice", cal: 560, protein: 42, carbs: 62, fat: 12, fiber: 6, emoji: "🥢", time: "25 min", tags: ["Very High Protein", "Vegan"] },
      { name: "Chickpea Coconut Curry", cal: 540, protein: 20, carbs: 68, fat: 18, fiber: 12, emoji: "🍛", time: "30 min", tags: ["Vegan", "Anti-Inflammatory"] },
      { name: "Stuffed Bell Peppers (Quinoa)", cal: 500, protein: 20, carbs: 66, fat: 14, fiber: 10, emoji: "🫑", time: "40 min", tags: ["Colorful", "Nutrient Dense"] },
    ],
    snacks: [
      { name: "Roasted Chickpeas", cal: 150, protein: 8, carbs: 20, fat: 4, fiber: 6, emoji: "🟡", time: "5 min", tags: ["Crunchy", "High Fiber"] },
      { name: "Almond Butter + Apple", cal: 190, protein: 5, carbs: 24, fat: 10, fiber: 5, emoji: "🍎", time: "2 min", tags: ["Vegan", "Fiber"] },
      { name: "Energy Bliss Balls", cal: 180, protein: 6, carbs: 22, fat: 8, fiber: 4, emoji: "🟤", time: "Prep", tags: ["Dates", "Portable"] },
    ],
  },
  "Senior Vitality": {
    breakfast: [
      { name: "Soft Scrambled Eggs + Toast", cal: 360, protein: 18, carbs: 36, fat: 14, fiber: 3, emoji: "🍳", time: "10 min", tags: ["Soft", "Easy Digest"] },
      { name: "Warm Porridge + Banana", cal: 380, protein: 10, carbs: 68, fat: 8, fiber: 7, emoji: "🍌", time: "10 min", tags: ["Easy Digest", "Potassium"] },
      { name: "Yogurt + Stewed Fruit", cal: 300, protein: 14, carbs: 46, fat: 6, fiber: 4, emoji: "🍑", time: "5 min", tags: ["Probiotic", "Bone Health"] },
      { name: "Soft Whole Grain Pancakes", cal: 400, protein: 16, carbs: 58, fat: 10, fiber: 5, emoji: "🥞", time: "15 min", tags: ["Calcium Fortified", "Soft"] },
    ],
    lunch: [
      { name: "Chicken Vegetable Soup", cal: 380, protein: 30, carbs: 32, fat: 12, fiber: 5, emoji: "🍲", time: "20 min", tags: ["Easy Chew", "Warming"] },
      { name: "Soft Lentil Stew + Bread", cal: 420, protein: 20, carbs: 56, fat: 10, fiber: 10, emoji: "🍛", time: "25 min", tags: ["Iron Rich", "Easy Digest"] },
      { name: "Tuna Salad Sandwich", cal: 400, protein: 28, carbs: 38, fat: 14, fiber: 4, emoji: "🥪", time: "8 min", tags: ["Omega-3", "Easy"] },
      { name: "Vegetable Frittata", cal: 360, protein: 22, carbs: 18, fat: 20, fiber: 4, emoji: "🥘", time: "20 min", tags: ["Calcium", "Vitamin D"] },
    ],
    dinner: [
      { name: "Baked Salmon + Soft Veg", cal: 480, protein: 38, carbs: 28, fat: 22, fiber: 6, emoji: "🐟", time: "25 min", tags: ["Omega-3", "Vitamin D"] },
      { name: "Slow Cooked Chicken", cal: 440, protein: 40, carbs: 20, fat: 18, fiber: 4, emoji: "🍗", time: "30 min", tags: ["Tender", "Easy Chew"] },
      { name: "Bean & Vegetable Casserole", cal: 400, protein: 18, carbs: 52, fat: 10, fiber: 12, emoji: "🫘", time: "35 min", tags: ["High Fiber", "Plant-Based"] },
      { name: "Poached Cod + Mashed Potato", cal: 420, protein: 36, carbs: 40, fat: 10, fiber: 4, emoji: "🐟", time: "25 min", tags: ["Soft", "Easy Digest"] },
    ],
    snacks: [
      { name: "Yogurt + Honey", cal: 160, protein: 10, carbs: 24, fat: 3, fiber: 0, emoji: "🍯", time: "1 min", tags: ["Probiotic", "Calcium"] },
      { name: "Banana + Peanut Butter", cal: 200, protein: 6, carbs: 28, fat: 8, fiber: 3, emoji: "🍌", time: "2 min", tags: ["Potassium", "Soft"] },
      { name: "Warm Milk + Almonds", cal: 180, protein: 8, carbs: 14, fat: 10, fiber: 1, emoji: "🥛", time: "3 min", tags: ["Calcium", "Pre-Sleep"] },
    ],
  },
  "Athletic Endurance": {
    breakfast: [
      { name: "Carb Load Oatmeal Bowl", cal: 620, protein: 22, carbs: 96, fat: 14, fiber: 8, emoji: "🌾", time: "10 min", tags: ["Pre-Race", "Carb Load"] },
      { name: "Banana Pancake Stack", cal: 680, protein: 20, carbs: 104, fat: 16, fiber: 6, emoji: "🥞", time: "20 min", tags: ["Carb Load", "Energy Dense"] },
      { name: "Bagel + Nut Butter + Banana", cal: 600, protein: 18, carbs: 92, fat: 14, fiber: 5, emoji: "🥯", time: "5 min", tags: ["Pre-Workout", "Quick"] },
      { name: "Rice Porridge + Sweet Potato", cal: 580, protein: 16, carbs: 98, fat: 8, fiber: 6, emoji: "🍠", time: "15 min", tags: ["Slow Release", "Carb Load"] },
    ],
    lunch: [
      { name: "Pasta Chicken Power Bowl", cal: 780, protein: 50, carbs: 90, fat: 16, fiber: 6, emoji: "🍝", time: "25 min", tags: ["Carb + Protein", "Recovery"] },
      { name: "Brown Rice + Salmon + Veg", cal: 720, protein: 46, carbs: 78, fat: 20, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Recovery"] },
      { name: "Baked Potato + Tuna + Salad", cal: 640, protein: 40, carbs: 72, fat: 14, fiber: 8, emoji: "🥔", time: "15 min", tags: ["Post-Workout", "Balanced"] },
      { name: "Chicken Burrito Bowl", cal: 760, protein: 52, carbs: 82, fat: 18, fiber: 10, emoji: "🌯", time: "20 min", tags: ["Recovery Meal", "Complete"] },
    ],
    dinner: [
      { name: "Pasta + Beef Bolognese", cal: 820, protein: 50, carbs: 92, fat: 22, fiber: 6, emoji: "🍝", time: "35 min", tags: ["Carb Load", "Protein Repair"] },
      { name: "Chicken + Quinoa + Roast Veg", cal: 760, protein: 54, carbs: 76, fat: 20, fiber: 8, emoji: "🍗", time: "35 min", tags: ["Complete Recovery", "Balanced"] },
      { name: "Salmon + Sweet Potato Mash", cal: 740, protein: 46, carbs: 72, fat: 24, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Glycogen Replenish"] },
      { name: "Beef Stir Fry + Noodles", cal: 800, protein: 52, carbs: 84, fat: 22, fiber: 5, emoji: "🥢", time: "25 min", tags: ["Iron Rich", "Energy Dense"] },
    ],
    snacks: [
      { name: "Banana + Dates + Almonds", cal: 280, protein: 6, carbs: 46, fat: 10, fiber: 5, emoji: "🍌", time: "2 min", tags: ["Fast Energy", "Natural Sugar"] },
      { name: "Rice Cake + Honey", cal: 160, protein: 2, carbs: 32, fat: 2, fiber: 1, emoji: "🍯", time: "1 min", tags: ["Pre-Run", "Easily Digestible"] },
      { name: "Chocolate Milk", cal: 220, protein: 8, carbs: 34, fat: 6, fiber: 0, emoji: "🥛", time: "1 min", tags: ["Recovery Drink", "Classic"] },
    ],
  },
};

export const WATER_TIP = [
  "Drink a glass of water before each meal to aid digestion and control appetite.",
  "Carry a 750ml water bottle and aim to refill it twice daily.",
  "Herbal teas count toward hydration — try green tea for metabolism support.",
  "Add lemon or cucumber to water for extra antioxidants.",
  "Your urine should be pale yellow — that's your hydration check.",
];

export const GOAL_INFO: Record<string, GoalInfoType> = {
  "Weight Loss": { icon: "🔥", desc: "Caloric deficit with high protein to preserve muscle", color: "#f97316" },
  "Muscle Gain": { icon: "💪", desc: "Caloric surplus with high protein & complex carbs", color: "#6366f1" },
  "Maintenance": { icon: "⚖️", desc: "Balanced macros matched to your energy output", color: "#14b8a6" },
  "Diabetes Management": { icon: "🩺", desc: "Low GI foods to support stable blood sugar", color: "#0ea5e9" },
  "Heart Health": { icon: "❤️", desc: "Omega-3 rich, low saturated fat, high fiber", color: "#ec4899" },
  "Plant-Based Performance": { icon: "🌱", desc: "Complete plant proteins for peak athletic output", color: "#22c55e" },
  "Senior Vitality": { icon: "🌟", desc: "Nutrient-dense, easy to digest, bone & brain support", color: "#a855f7" },
  "Athletic Endurance": { icon: "⚡", desc: "High-carb fueling for training & race day performance", color: "#eab308" },
};

export const SLEEP_TIPS: Record<string, { hours: string; tip: string; foods: string[] }> = {
  "Weight Loss": { hours: "7–8 hours", tip: "Poor sleep increases ghrelin (hunger hormone). Prioritize sleep to reduce cravings.", foods: ["Chamomile tea", "Kiwi", "Almonds"] },
  "Muscle Gain": { hours: "8–9 hours", tip: "Growth hormone peaks during deep sleep — essential for muscle recovery.", foods: ["Casein protein", "Cottage cheese", "Tart cherry juice"] },
  "Maintenance": { hours: "7–8 hours", tip: "Consistent sleep schedule supports metabolic balance and energy.", foods: ["Warm milk", "Turkey", "Bananas"] },
  "Diabetes Management": { hours: "7–8 hours", tip: "Sleep deprivation impairs insulin sensitivity. Maintain regular sleep.", foods: ["Herbal tea", "Walnuts", "Whole grain crackers"] },
  "Heart Health": { hours: "7–8 hours", tip: "Less than 6 hours of sleep raises cardiovascular risk by 20%.", foods: ["Fatty fish", "Magnesium-rich foods", "Oatmeal"] },
  "Plant-Based Performance": { hours: "7–9 hours", tip: "Plant athletes need adequate sleep for amino acid synthesis and recovery.", foods: ["Hemp seed milk", "Tart cherries", "Pumpkin seeds"] },
  "Senior Vitality": { hours: "7–8 hours", tip: "Quality sleep supports cognitive function and bone density in seniors.", foods: ["Warm milk", "Banana", "Honey"] },
  "Athletic Endurance": { hours: "8–10 hours", tip: "Elite athletes sleep 9+ hours. Sleep is your #1 recovery tool.", foods: ["Tart cherry juice", "Casein shake", "Rice + turkey"] },
};

export const MEAL_SCHEDULES: Record<string, { meal: string; time: string; icon: string }[]> = {
  "Weight Loss": [
    { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
    { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
    { meal: "Snack", time: "3:30 PM", icon: "🍎" },
    { meal: "Dinner", time: "6:30 PM", icon: "🌙" },
    { meal: "Cut-off", time: "7:30 PM", icon: "🚫" },
  ],
  "Muscle Gain": [
    { meal: "Breakfast", time: "7:00 AM", icon: "🌅" },
    { meal: "Mid-Morning Snack", time: "10:00 AM", icon: "💪" },
    { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
    { meal: "Pre-Workout Snack", time: "4:00 PM", icon: "⚡" },
    { meal: "Dinner", time: "7:30 PM", icon: "🌙" },
    { meal: "Pre-Sleep Snack", time: "9:30 PM", icon: "🥛" },
  ],
  "Maintenance": [
    { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
    { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
    { meal: "Snack", time: "4:00 PM", icon: "🍎" },
    { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
  ],
  "Diabetes Management": [
    { meal: "Breakfast", time: "7:30 AM", icon: "🌅" },
    { meal: "Mid-Morning Snack", time: "10:00 AM", icon: "🩺" },
    { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
    { meal: "Afternoon Snack", time: "3:30 PM", icon: "🍎" },
    { meal: "Dinner", time: "6:00 PM", icon: "🌙" },
    { meal: "Evening Snack", time: "8:00 PM", icon: "🥛" },
  ],
  "Heart Health": [
    { meal: "Breakfast", time: "7:30 AM", icon: "🌅" },
    { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
    { meal: "Snack", time: "4:00 PM", icon: "🍎" },
    { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
  ],
  "Plant-Based Performance": [
    { meal: "Breakfast", time: "7:00 AM", icon: "🌅" },
    { meal: "Mid-Morning Snack", time: "10:00 AM", icon: "🌱" },
    { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
    { meal: "Pre-Workout", time: "4:00 PM", icon: "⚡" },
    { meal: "Dinner", time: "7:30 PM", icon: "🌙" },
  ],
  "Senior Vitality": [
    { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
    { meal: "Mid-Morning Snack", time: "10:30 AM", icon: "☕" },
    { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
    { meal: "Afternoon Snack", time: "3:00 PM", icon: "🍎" },
    { meal: "Dinner", time: "5:30 PM", icon: "🌙" },
  ],
  "Athletic Endurance": [
    { meal: "Pre-Training Meal", time: "6:30 AM", icon: "⚡" },
    { meal: "Post-Training", time: "9:00 AM", icon: "💪" },
    { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
    { meal: "Afternoon Fuel", time: "3:30 PM", icon: "🍌" },
    { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
    { meal: "Recovery Snack", time: "9:00 PM", icon: "🥛" },
  ],
};
