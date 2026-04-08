import { useState } from "react";
import { T } from "./theme";
import { FoodItem, FOODS, MealPlan } from "./data";

// ── BMI Visual Gauge ──
export function BMIGauge({ bmi, category }: { bmi: number; category: string }) {
  const clampedBmi = Math.min(Math.max(bmi, 14), 40);
  const pct = ((clampedBmi - 14) / (40 - 14)) * 100;
  const getColor = () => {
    if (bmi < 18.5) return "#58a6ff";
    if (bmi < 25) return "#00d4aa";
    if (bmi < 30) return "#f0b429";
    return "#ff6b6b";
  };
  const zones = [
    { label: "Under", range: "< 18.5", pct: ((18.5 - 14) / 26) * 100, color: "#58a6ff" },
    { label: "Normal", range: "18.5–25", pct: ((25 - 18.5) / 26) * 100, color: "#00d4aa" },
    { label: "Over", range: "25–30", pct: ((30 - 25) / 26) * 100, color: "#f0b429" },
    { label: "Obese", range: "30+", pct: ((40 - 30) / 26) * 100, color: "#ff6b6b" },
  ];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        📏 BMI Analysis
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ position: "relative", width: 100, height: 100, flexShrink: 0 }}>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke={T.borderLight} strokeWidth="8" />
            <circle cx="50" cy="50" r="42" fill="none" stroke={getColor()} strokeWidth="8"
              strokeDasharray={`${(pct / 100) * 264} 264`} strokeLinecap="round"
              transform="rotate(-90 50 50)" style={{ transition: "stroke-dasharray 1s ease" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="sg" style={{ fontWeight: 800, fontSize: 20, color: getColor() }}>{bmi}</div>
            <div style={{ fontSize: 8, color: T.textMuted, fontWeight: 600 }}>{category}</div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", height: 12, borderRadius: 99, overflow: "hidden", marginBottom: 8 }}>
            {zones.map(z => (
              <div key={z.label} style={{ width: `${z.pct}%`, background: z.color, position: "relative" }}>
                {pct >= ((parseFloat(z.range) - 14) / 26) * 100 && pct < ((parseFloat(z.range) - 14) / 26) * 100 + z.pct && (
                  <div style={{ position: "absolute", top: -2, left: `${((pct - zones.slice(0, zones.indexOf(z)).reduce((a, b) => a + b.pct, 0)) / z.pct) * 100}%`, width: 4, height: 16, background: T.text, borderRadius: 2, boxShadow: "0 0 6px rgba(255,255,255,0.5)" }} />
                )}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 4 }}>
            {zones.map(z => (
              <div key={z.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: z.color }}>{z.label}</div>
                <div style={{ fontSize: 8, color: T.textFaint }}>{z.range}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Health Score ──
export function HealthScore({ bmi, goal, activity, fiber, protein, targetCal, actualCal }: {
  bmi: number; goal: string; activity: string; fiber: number; protein: number; targetCal: number; actualCal: number;
}) {
  const bmiScore = bmi >= 18.5 && bmi < 25 ? 25 : bmi >= 16 && bmi < 30 ? 15 : 5;
  const calAccuracy = Math.max(0, 25 - Math.abs(targetCal - actualCal) / targetCal * 50);
  const fiberScore = Math.min(fiber / 38 * 20, 20);
  const proteinScore = Math.min(protein / 120 * 15, 15);
  const actScore = { Sedentary: 3, Light: 7, Moderate: 11, Active: 14, "Very Active": 15 }[activity] || 7;
  const total = Math.round(bmiScore + calAccuracy + fiberScore + proteinScore + actScore);
  const getGrade = () => total >= 85 ? "A+" : total >= 75 ? "A" : total >= 65 ? "B+" : total >= 55 ? "B" : total >= 45 ? "C" : "D";
  const getColor = () => total >= 75 ? "#00d4aa" : total >= 55 ? "#f0b429" : "#ff6b6b";

  const factors = [
    { label: "BMI Range", score: bmiScore, max: 25, color: "#58a6ff" },
    { label: "Calorie Match", score: Math.round(calAccuracy), max: 25, color: "#00d4aa" },
    { label: "Fiber Intake", score: Math.round(fiberScore), max: 20, color: "#22c55e" },
    { label: "Protein Intake", score: Math.round(proteinScore), max: 15, color: "#ff6b6b" },
    { label: "Activity Level", score: actScore, max: 15, color: "#f0b429" },
  ];

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        🏆 Health Score
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ position: "relative", width: 90, height: 90, flexShrink: 0 }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="38" fill="none" stroke={T.borderLight} strokeWidth="7" />
            <circle cx="45" cy="45" r="38" fill="none" stroke={getColor()} strokeWidth="7"
              strokeDasharray={`${(total / 100) * 239} 239`} strokeLinecap="round"
              transform="rotate(-90 45 45)" style={{ transition: "stroke-dasharray 1.5s ease" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="sg" style={{ fontWeight: 800, fontSize: 22, color: getColor() }}>{total}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: getColor() }}>{getGrade()}</div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          {factors.map(f => (
            <div key={f.label} style={{ marginBottom: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                <span style={{ fontSize: 10, color: T.textMuted }}>{f.label}</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: f.color }}>{f.score}/{f.max}</span>
              </div>
              <div style={{ background: T.borderLight, borderRadius: 99, height: 4, overflow: "hidden" }}>
                <div style={{ width: `${(f.score / f.max) * 100}%`, height: "100%", background: f.color, borderRadius: 99, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Exercise Recommendations ──
export function ExerciseRecommendations({ goal, weight }: { goal: string; weight: number }) {
  const exercises: Record<string, { name: string; icon: string; duration: string; calBurn: number; intensity: string }[]> = {
    "Weight Loss": [
      { name: "HIIT Training", icon: "🏃", duration: "30 min", calBurn: Math.round(weight * 0.15 * 30), intensity: "High" },
      { name: "Brisk Walking", icon: "🚶", duration: "45 min", calBurn: Math.round(weight * 0.06 * 45), intensity: "Low" },
      { name: "Swimming", icon: "🏊", duration: "40 min", calBurn: Math.round(weight * 0.12 * 40), intensity: "Medium" },
      { name: "Cycling", icon: "🚴", duration: "35 min", calBurn: Math.round(weight * 0.1 * 35), intensity: "Medium" },
    ],
    "Muscle Gain": [
      { name: "Weight Training", icon: "🏋️", duration: "60 min", calBurn: Math.round(weight * 0.08 * 60), intensity: "High" },
      { name: "Pull-ups & Push-ups", icon: "💪", duration: "30 min", calBurn: Math.round(weight * 0.1 * 30), intensity: "High" },
      { name: "Deadlifts & Squats", icon: "🦵", duration: "45 min", calBurn: Math.round(weight * 0.09 * 45), intensity: "High" },
      { name: "Light Cardio", icon: "🚶", duration: "20 min", calBurn: Math.round(weight * 0.06 * 20), intensity: "Low" },
    ],
    "Maintenance": [
      { name: "Yoga", icon: "🧘", duration: "45 min", calBurn: Math.round(weight * 0.04 * 45), intensity: "Low" },
      { name: "Jogging", icon: "🏃", duration: "30 min", calBurn: Math.round(weight * 0.12 * 30), intensity: "Medium" },
      { name: "Dance Fitness", icon: "💃", duration: "40 min", calBurn: Math.round(weight * 0.09 * 40), intensity: "Medium" },
      { name: "Stretching", icon: "🤸", duration: "20 min", calBurn: Math.round(weight * 0.03 * 20), intensity: "Low" },
    ],
    "Diabetes Management": [
      { name: "Walking After Meals", icon: "🚶", duration: "15 min", calBurn: Math.round(weight * 0.05 * 15), intensity: "Low" },
      { name: "Light Resistance", icon: "🏋️", duration: "30 min", calBurn: Math.round(weight * 0.06 * 30), intensity: "Low" },
      { name: "Swimming", icon: "🏊", duration: "30 min", calBurn: Math.round(weight * 0.1 * 30), intensity: "Medium" },
      { name: "Tai Chi", icon: "🧘", duration: "30 min", calBurn: Math.round(weight * 0.04 * 30), intensity: "Low" },
    ],
    "Heart Health": [
      { name: "Brisk Walking", icon: "🚶", duration: "40 min", calBurn: Math.round(weight * 0.06 * 40), intensity: "Low" },
      { name: "Cycling", icon: "🚴", duration: "35 min", calBurn: Math.round(weight * 0.1 * 35), intensity: "Medium" },
      { name: "Swimming", icon: "🏊", duration: "30 min", calBurn: Math.round(weight * 0.12 * 30), intensity: "Medium" },
      { name: "Elliptical", icon: "🏃", duration: "30 min", calBurn: Math.round(weight * 0.08 * 30), intensity: "Low" },
    ],
    "Plant-Based Performance": [
      { name: "CrossFit", icon: "🏋️", duration: "50 min", calBurn: Math.round(weight * 0.12 * 50), intensity: "High" },
      { name: "Running", icon: "🏃", duration: "40 min", calBurn: Math.round(weight * 0.13 * 40), intensity: "Medium" },
      { name: "Calisthenics", icon: "🤸", duration: "35 min", calBurn: Math.round(weight * 0.1 * 35), intensity: "Medium" },
      { name: "Rock Climbing", icon: "🧗", duration: "45 min", calBurn: Math.round(weight * 0.11 * 45), intensity: "High" },
    ],
    "Senior Vitality": [
      { name: "Gentle Walking", icon: "🚶", duration: "30 min", calBurn: Math.round(weight * 0.04 * 30), intensity: "Low" },
      { name: "Chair Yoga", icon: "🧘", duration: "25 min", calBurn: Math.round(weight * 0.03 * 25), intensity: "Low" },
      { name: "Water Aerobics", icon: "🏊", duration: "30 min", calBurn: Math.round(weight * 0.06 * 30), intensity: "Low" },
      { name: "Balance Exercises", icon: "🤸", duration: "15 min", calBurn: Math.round(weight * 0.03 * 15), intensity: "Low" },
    ],
    "Athletic Endurance": [
      { name: "Long Distance Run", icon: "🏃", duration: "60 min", calBurn: Math.round(weight * 0.13 * 60), intensity: "High" },
      { name: "Interval Sprints", icon: "⚡", duration: "30 min", calBurn: Math.round(weight * 0.18 * 30), intensity: "Very High" },
      { name: "Hill Training", icon: "⛰️", duration: "45 min", calBurn: Math.round(weight * 0.15 * 45), intensity: "High" },
      { name: "Recovery Jog", icon: "🚶", duration: "30 min", calBurn: Math.round(weight * 0.08 * 30), intensity: "Low" },
    ],
  };

  const exs = exercises[goal] || exercises["Maintenance"];
  const totalBurn = exs.reduce((s, e) => s + e.calBurn, 0);

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
          🏋️ Exercise Recommendations
        </div>
        <div style={{ fontSize: 11, color: T.accent, fontWeight: 600 }}>~{totalBurn} kcal total burn</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {exs.map((e, i) => (
          <div key={i} className="card-hover" style={{ background: T.surface, borderRadius: 10, padding: "10px 12px", border: `1px solid ${T.borderLight}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 20 }}>{e.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: T.text }}>{e.name}</div>
                <div style={{ fontSize: 10, color: T.textMuted }}>{e.duration}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: T.accent, background: `${T.accent}12`, borderRadius: 6, padding: "2px 6px" }}>🔥 {e.calBurn} kcal</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: e.intensity === "High" || e.intensity === "Very High" ? T.red : e.intensity === "Medium" ? T.gold : T.blue, background: `${e.intensity === "High" || e.intensity === "Very High" ? T.red : e.intensity === "Medium" ? T.gold : T.blue}12`, borderRadius: 6, padding: "2px 6px" }}>{e.intensity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Grocery List ──
export function GroceryList({ plan }: { plan: MealPlan }) {
  const [copied, setCopied] = useState(false);

  const ingredientMap: Record<string, string[]> = {
    "Greek Yogurt Parfait": ["Greek yogurt", "Granola", "Mixed berries", "Honey"],
    "Veggie Omelette": ["Eggs", "Bell peppers", "Onion", "Spinach", "Cheese"],
    "Overnight Oats": ["Oats", "Milk", "Chia seeds", "Banana", "Honey"],
    "Spinach Egg White Scramble": ["Egg whites", "Spinach", "Garlic", "Olive oil"],
    "Chia Berry Smoothie Bowl": ["Chia seeds", "Mixed berries", "Banana", "Almond milk"],
    "Grilled Chicken Salad": ["Chicken breast", "Mixed greens", "Cherry tomatoes", "Cucumber", "Olive oil"],
    "Turkey Lettuce Wraps": ["Ground turkey", "Lettuce", "Carrots", "Soy sauce", "Ginger"],
    "Quinoa Buddha Bowl": ["Quinoa", "Sweet potato", "Chickpeas", "Tahini", "Kale"],
    "Baked Salmon + Broccoli": ["Salmon fillet", "Broccoli", "Lemon", "Garlic", "Olive oil"],
    "Zucchini Noodles + Turkey": ["Zucchini", "Ground turkey", "Tomato sauce", "Garlic", "Parmesan"],
    "Protein Pancakes": ["Protein powder", "Banana", "Eggs", "Oats", "Maple syrup"],
    "Chicken Rice Power Bowl": ["Chicken breast", "Brown rice", "Avocado", "Black beans", "Salsa"],
    "Steak + Sweet Potato": ["Steak", "Sweet potato", "Asparagus", "Butter", "Garlic"],
    "Salmon + Brown Rice": ["Salmon fillet", "Brown rice", "Soy sauce", "Ginger", "Green beans"],
    "Apple + Almond Butter": ["Apples", "Almond butter"],
    "Hummus + Veggie Sticks": ["Hummus", "Carrots", "Celery", "Bell peppers"],
    "Hard Boiled Eggs": ["Eggs"],
    "Edamame (Steamed)": ["Edamame", "Sea salt"],
    "Cottage Cheese + Berries": ["Cottage cheese", "Mixed berries"],
    "Protein Shake + Banana": ["Protein powder", "Banana", "Milk"],
    "Peanut Butter Rice Cakes": ["Rice cakes", "Peanut butter"],
    "Tuna + Crackers": ["Canned tuna", "Whole grain crackers"],
  };

  const meals = [plan.breakfast, plan.lunch, plan.dinner, plan.snack1, plan.snack2].filter(Boolean);
  const allIngredients = new Set<string>();
  meals.forEach(m => {
    const ings = ingredientMap[m.name];
    if (ings) ings.forEach(i => allIngredients.add(i));
    else {
      // Generate generic ingredients from meal name
      m.name.split(/[+&,]/).map(p => p.trim()).filter(Boolean).forEach(p => allIngredients.add(p));
    }
  });

  const categories: Record<string, string[]> = {
    "🥩 Proteins": [],
    "🥬 Vegetables": [],
    "🍎 Fruits": [],
    "🌾 Grains & Pantry": [],
    "🥛 Dairy & Other": [],
  };

  const proteins = ["chicken", "turkey", "salmon", "steak", "tuna", "egg", "beef", "fish", "shrimp", "cod", "tofu", "tempeh", "seitan", "protein powder", "cottage cheese"];
  const veggies = ["spinach", "broccoli", "kale", "carrot", "celery", "pepper", "onion", "garlic", "zucchini", "asparagus", "tomato", "cucumber", "lettuce", "edamame", "sweet potato", "cauliflower", "green beans", "beet"];
  const fruits = ["banana", "apple", "berries", "lemon", "pomegranate", "kiwi", "cherry"];
  const grains = ["rice", "oats", "quinoa", "bread", "pasta", "crackers", "granola", "noodle", "bagel", "tortilla", "rice cake"];

  allIngredients.forEach(ing => {
    const lower = ing.toLowerCase();
    if (proteins.some(p => lower.includes(p))) categories["🥩 Proteins"].push(ing);
    else if (veggies.some(v => lower.includes(v))) categories["🥬 Vegetables"].push(ing);
    else if (fruits.some(f => lower.includes(f))) categories["🍎 Fruits"].push(ing);
    else if (grains.some(g => lower.includes(g))) categories["🌾 Grains & Pantry"].push(ing);
    else categories["🥛 Dairy & Other"].push(ing);
  });

  const handleCopy = () => {
    const text = Object.entries(categories)
      .filter(([, items]) => items.length > 0)
      .map(([cat, items]) => `${cat}\n${items.map(i => `  ☐ ${i}`).join("\n")}`)
      .join("\n\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
          🛒 Grocery List
        </div>
        <button onClick={handleCopy} style={{ background: `${T.accent}15`, border: `1px solid ${T.accent}30`, color: T.accent, borderRadius: 8, padding: "4px 10px", fontSize: 11, fontWeight: 600 }}>
          {copied ? "✓ Copied!" : "📋 Copy List"}
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {Object.entries(categories).filter(([, items]) => items.length > 0).map(([cat, items]) => (
          <div key={cat} style={{ background: T.surface, borderRadius: 10, padding: "10px 12px", border: `1px solid ${T.borderLight}` }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.text, marginBottom: 6 }}>{cat}</div>
            {items.map(item => (
              <div key={item} style={{ fontSize: 11, color: T.textMuted, padding: "2px 0", display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, border: `1.5px solid ${T.border}`, flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Progress Projection ──
export function ProgressProjection({ goal, weight, tdee, targetCal }: { goal: string; weight: number; tdee: number; targetCal: number }) {
  const deficit = tdee - targetCal;
  const weeklyChange = (deficit * 7) / 7700; // kg per week (7700 cal = 1 kg)
  
  const weeks = [0, 2, 4, 8, 12, 16, 24];
  const projections = weeks.map(w => {
    if (goal === "Muscle Gain" || goal === "Athletic Endurance") {
      return { week: w, weight: +(weight + w * 0.15).toFixed(1) }; // ~0.15 kg/week gain
    }
    return { week: w, weight: +(weight - w * weeklyChange).toFixed(1) };
  });

  const maxW = Math.max(...projections.map(p => p.weight));
  const minW = Math.min(...projections.map(p => p.weight));
  const range = maxW - minW || 1;

  const goalWeight = goal === "Weight Loss" 
    ? Math.round(22 * (parseFloat(String(weight)) > 0 ? 1 : 1) * Math.pow(1.7, 2)) // approximate ideal
    : goal === "Muscle Gain" ? Math.round(weight + 5)
    : weight;

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
        📈 Progress Projection
      </div>
      <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 14 }}>
        {goal === "Weight Loss" 
          ? `Estimated loss: ~${Math.abs(weeklyChange).toFixed(2)} kg/week at ${Math.abs(deficit)} kcal deficit`
          : goal === "Muscle Gain" || goal === "Athletic Endurance"
          ? "Estimated gain: ~0.15 kg/week with caloric surplus"
          : "Maintaining current weight with balanced intake"}
      </div>
      {/* Chart */}
      <div style={{ position: "relative", height: 120, marginBottom: 8 }}>
        <svg width="100%" height="120" viewBox="0 0 320 120" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 1, 2, 3].map(i => (
            <line key={i} x1="0" y1={i * 30 + 15} x2="320" y2={i * 30 + 15} stroke={T.borderLight} strokeWidth="0.5" />
          ))}
          {/* Line */}
          <polyline
            fill="none"
            stroke={T.accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={projections.map((p, i) => {
              const x = (i / (projections.length - 1)) * 300 + 10;
              const y = 105 - ((p.weight - minW) / range) * 85;
              return `${x},${y}`;
            }).join(" ")}
          />
          {/* Area fill */}
          <polygon
            fill={`${T.accent}15`}
            points={`10,105 ${projections.map((p, i) => {
              const x = (i / (projections.length - 1)) * 300 + 10;
              const y = 105 - ((p.weight - minW) / range) * 85;
              return `${x},${y}`;
            }).join(" ")} 310,105`}
          />
          {/* Points */}
          {projections.map((p, i) => {
            const x = (i / (projections.length - 1)) * 300 + 10;
            const y = 105 - ((p.weight - minW) / range) * 85;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="4" fill={T.accent} stroke={T.card} strokeWidth="2" />
                <text x={x} y={y - 10} textAnchor="middle" fill={T.textMuted} fontSize="8" fontWeight="600">{p.weight}kg</text>
                <text x={x} y="118" textAnchor="middle" fill={T.textFaint} fontSize="7">W{p.week}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ── Weekly Meal Planner ──
export function WeeklyMealPlanner({ goal }: { goal: string }) {
  const [activeDay, setActiveDay] = useState(0);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  const foodSet = FOODS[goal] || FOODS["Maintenance"];
  const pick = <T,>(arr: T[], seed: number): T => arr[seed % arr.length];

  const weekPlan = days.map((_, dayIdx) => ({
    breakfast: pick(foodSet.breakfast, dayIdx),
    lunch: pick(foodSet.lunch, dayIdx + 3),
    dinner: pick(foodSet.dinner, dayIdx + 1),
    snack: pick(foodSet.snacks, dayIdx + 2),
  }));

  const dayPlan = weekPlan[activeDay];
  const dayCal = dayPlan.breakfast.cal + dayPlan.lunch.cal + dayPlan.dinner.cal + dayPlan.snack.cal;

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
          📅 7-Day Meal Plan
        </div>
        <div style={{ fontSize: 11, color: T.accent, fontWeight: 600 }}>{dayCal} kcal</div>
      </div>
      {/* Day tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
        {days.map((d, i) => (
          <button key={d} onClick={() => setActiveDay(i)} style={{
            flex: 1, padding: "6px 0", borderRadius: 8, fontSize: 11, fontWeight: 700,
            border: `1px solid ${activeDay === i ? T.accent : T.borderLight}`,
            background: activeDay === i ? `${T.accent}18` : T.surface,
            color: activeDay === i ? T.accent : T.textMuted,
          }}>{d}</button>
        ))}
      </div>
      {/* Day meals */}
      {([
        ["🌅", "Breakfast", dayPlan.breakfast],
        ["☀️", "Lunch", dayPlan.lunch],
        ["🌙", "Dinner", dayPlan.dinner],
        ["🍎", "Snack", dayPlan.snack],
      ] as [string, string, FoodItem][]).map(([icon, label, meal]) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: label !== "Snack" ? `1px solid ${T.borderLight}` : "none" }}>
          <span style={{ fontSize: 16 }}>{icon}</span>
          <span style={{ fontSize: 18, width: 32, textAlign: "center" }}>{meal.emoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text }}>{meal.name}</div>
            <div style={{ fontSize: 10, color: T.textMuted }}>P: {meal.protein}g · C: {meal.carbs}g · F: {meal.fat}g</div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: T.accent }}>{meal.cal} kcal</div>
        </div>
      ))}
    </div>
  );
}

// ── Daily Motivation ──
export function DailyMotivation({ goal }: { goal: string }) {
  const quotes: Record<string, string[]> = {
    "Weight Loss": [
      "Every healthy meal is a step toward the body you deserve.",
      "You don't have to be perfect — you just have to keep going.",
      "Your body is not a punishment. Nourish it with love.",
    ],
    "Muscle Gain": [
      "Muscles are built in the kitchen and sculpted in the gym.",
      "Today's protein is tomorrow's strength.",
      "Consistency beats intensity. Show up every day.",
    ],
    "Maintenance": [
      "Balance is not about perfection, it's about progress.",
      "You've built great habits — keep nurturing them.",
      "Health is a lifestyle, not a destination.",
    ],
    "Diabetes Management": [
      "Every blood sugar-friendly meal is an investment in your future.",
      "Small consistent choices create big health changes.",
      "You are stronger than any craving.",
    ],
    "Heart Health": [
      "A healthy heart starts with a healthy plate.",
      "Every omega-3 rich meal powers your heart for years to come.",
      "Love your heart — it works for you 24/7.",
    ],
    "Plant-Based Performance": [
      "Plants fuel champions. You are proof.",
      "Compassion and performance — you can have both.",
      "Every plant-based meal heals you and the planet.",
    ],
    "Senior Vitality": [
      "Age is just a number. Vitality is a choice.",
      "Nourish your body today, enjoy independence tomorrow.",
      "Every nutritious meal adds life to your years.",
    ],
    "Athletic Endurance": [
      "Champions are made in the off-season kitchen.",
      "Fuel right, perform right, recover right.",
      "Your body is your most valuable equipment. Maintain it.",
    ],
  };

  const goalQuotes = quotes[goal] || quotes["Maintenance"];
  const todayIdx = new Date().getDate() % goalQuotes.length;

  const tips = [
    "🥗 Eat the rainbow — each color brings unique nutrients",
    "💧 Start your day with a glass of warm lemon water",
    "🧠 Mindful eating: chew slowly and savor each bite",
    "🌙 Avoid eating 2-3 hours before bedtime",
    "🏃 A 10-minute walk after meals improves digestion by 30%",
  ];
  const tipIdx = new Date().getDay() % tips.length;

  return (
    <div style={{ background: `linear-gradient(135deg, ${T.accent}08, ${T.purple}08)`, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.accent}20`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
        ✨ Daily Motivation
      </div>
      <div style={{ fontSize: 14, color: T.text, fontStyle: "italic", lineHeight: 1.6, marginBottom: 12, padding: "8px 12px", borderLeft: `3px solid ${T.accent}`, background: `${T.accent}08`, borderRadius: "0 8px 8px 0" }}>
        "{goalQuotes[todayIdx]}"
      </div>
      <div style={{ fontSize: 12, color: T.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
        {tips[tipIdx]}
      </div>
    </div>
  );
}

// ── Nutrient Deficiency Alert ──
export function NutrientAlerts({ diet, goal, fiber, protein }: { diet: string; goal: string; fiber: number; protein: number }) {
  const alerts: { icon: string; nutrient: string; status: "ok" | "warn" | "alert"; message: string }[] = [];

  if (diet === "Vegan") {
    alerts.push({ icon: "🔴", nutrient: "Vitamin B12", status: "alert", message: "Supplement recommended — not found in plant foods" });
    alerts.push({ icon: "🟡", nutrient: "Iron", status: "warn", message: "Include lentils, spinach, and fortified cereals" });
    alerts.push({ icon: "🟡", nutrient: "Omega-3 (DHA)", status: "warn", message: "Consider algae-based supplement" });
  }
  if (diet === "Vegetarian") {
    alerts.push({ icon: "🟡", nutrient: "Vitamin B12", status: "warn", message: "Ensure adequate dairy/egg intake or supplement" });
  }
  if (diet === "Keto") {
    alerts.push({ icon: "🟡", nutrient: "Fiber", status: "warn", message: "Low-carb diets can lack fiber — eat leafy greens" });
    alerts.push({ icon: "🟡", nutrient: "Potassium", status: "warn", message: "Supplement or eat avocados to prevent deficiency" });
  }
  if (fiber < 20) {
    alerts.push({ icon: "🔴", nutrient: "Fiber", status: "alert", message: `Only ${fiber}g today — aim for 25-38g` });
  }
  if (protein < 50) {
    alerts.push({ icon: "🔴", nutrient: "Protein", status: "alert", message: `Only ${protein}g today — minimum 50g recommended` });
  }
  if (goal === "Muscle Gain" && protein < 120) {
    alerts.push({ icon: "🟡", nutrient: "Protein", status: "warn", message: `${protein}g may be low for muscle gain — aim 1.6-2g/kg` });
  }

  // Always add positive items
  alerts.push({ icon: "🟢", nutrient: "Hydration", status: "ok", message: "Track your water intake above — aim for 8 cups" });

  if (alerts.filter(a => a.status !== "ok").length === 0) {
    alerts.unshift({ icon: "🟢", nutrient: "All Clear", status: "ok", message: "Your nutrition looks well-balanced today!" });
  }

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
        ⚠️ Nutrient Alerts
      </div>
      {alerts.map((a, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", marginBottom: 4, borderRadius: 8,
          background: a.status === "alert" ? `${T.red}08` : a.status === "warn" ? `${T.gold}08` : `${T.accent}08`,
          border: `1px solid ${a.status === "alert" ? T.red : a.status === "warn" ? T.gold : T.accent}15`,
        }}>
          <span style={{ fontSize: 14 }}>{a.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: T.text }}>{a.nutrient}</div>
            <div style={{ fontSize: 10, color: T.textMuted }}>{a.message}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Calorie Burn Equivalent ──
export function CalorieBurnEquivalent({ calories }: { calories: number }) {
  const equivalents = [
    { name: "Walking", icon: "🚶", perMin: 4.5 },
    { name: "Running", icon: "🏃", perMin: 11.5 },
    { name: "Cycling", icon: "🚴", perMin: 8 },
    { name: "Swimming", icon: "🏊", perMin: 9.5 },
    { name: "Jump Rope", icon: "⚡", perMin: 12 },
    { name: "Yoga", icon: "🧘", perMin: 3.5 },
  ];

  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 4 }}>
        🔥 Calorie Burn Equivalents
      </div>
      <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 12 }}>
        Time to burn today's {calories} kcal intake:
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {equivalents.map(e => {
          const mins = Math.round(calories / e.perMin);
          const hrs = Math.floor(mins / 60);
          const remMins = mins % 60;
          return (
            <div key={e.name} style={{ background: T.surface, borderRadius: 8, padding: "8px", textAlign: "center", border: `1px solid ${T.borderLight}` }}>
              <div style={{ fontSize: 18, marginBottom: 2 }}>{e.icon}</div>
              <div className="sg" style={{ fontSize: 13, fontWeight: 700, color: T.accent }}>{hrs > 0 ? `${hrs}h ${remMins}m` : `${mins}m`}</div>
              <div style={{ fontSize: 9, color: T.textMuted }}>{e.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
