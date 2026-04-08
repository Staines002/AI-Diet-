import { useState, useRef } from "react";
import { T, globalStyles } from "./theme";
import { FOODS, GOAL_INFO, UserProfile, MealPlan } from "./data";
import { NutrientBar, MealSection, StatCard, WaterTracker, MacroDonut, SleepRecommendation, MealTimeReminder } from "./Components";
import { BMIGauge, HealthScore, ExerciseRecommendations, GroceryList, ProgressProjection, WeeklyMealPlanner, DailyMotivation, NutrientAlerts, CalorieBurnEquivalent } from "./PremiumComponents";
import { downloadMealPlanPdf } from "./PdfGenerator";

export default function NutriAIApp() {
  const [step, setStep] = useState<"onboard" | "plan" | "chat">("onboard");
  const [profile, setProfile] = useState<UserProfile>({ name: "", age: "", weight: "", height: "", goal: "", diet: "", activity: "", gender: "Male" });
  const [plan, setPlan] = useState<MealPlan | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: string; content: string }[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const goals = Object.keys(GOAL_INFO);
  const diets = ["Omnivore", "Vegetarian", "Vegan", "Keto", "Mediterranean", "Paleo", "Gluten-Free"];
  const activities = ["Sedentary", "Light", "Moderate", "Active", "Very Active"];
  const genders = ["Male", "Female"];
  const actMult: Record<string, number> = { Sedentary: 1.2, Light: 1.375, Moderate: 1.55, Active: 1.725, "Very Active": 1.9 };

  const bmr = profile.age && profile.weight && profile.height
    ? profile.gender === "Female"
      ? Math.round((10 * +profile.weight) + (6.25 * +profile.height) - (5 * +profile.age) - 161)
      : Math.round((10 * +profile.weight) + (6.25 * +profile.height) - (5 * +profile.age) + 5)
    : 0;

  const tdee = bmr ? Math.round(bmr * (actMult[profile.activity] || 1.55)) : 0;
  const bmi = profile.weight && profile.height ? (+profile.weight / ((+profile.height / 100) ** 2)).toFixed(1) : null;
  const bmiCategory = bmi ? (+bmi < 18.5 ? "Underweight" : +bmi < 25 ? "Normal" : +bmi < 30 ? "Overweight" : "Obese") : "";

  const targetCal = (goal: string) => {
    if (goal === "Weight Loss") return Math.round(tdee * 0.8);
    if (goal === "Muscle Gain" || goal === "Athletic Endurance") return Math.round(tdee * 1.12);
    if (goal === "Diabetes Management" || goal === "Heart Health") return Math.round(tdee * 0.95);
    return tdee;
  };

  const generatePlan = () => {
    setLoading(true);
    setTimeout(() => {
      const foodSet = FOODS[profile.goal] || FOODS["Maintenance"];
      const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
      const snacks = [...foodSet.snacks];
      const s1 = pick(snacks);
      const s2 = pick(snacks.filter(s => s.name !== s1.name));
      setPlan({ breakfast: pick(foodSet.breakfast), lunch: pick(foodSet.lunch), dinner: pick(foodSet.dinner), snack1: s1, snack2: s2 });
      setRatings({});
      setLoading(false);
      setStep("plan");
    }, 2400);
  };

  const totalNutrients = plan ? (() => {
    const meals = [plan.breakfast, plan.lunch, plan.dinner, plan.snack1, plan.snack2].filter(Boolean);
    return { cal: meals.reduce((s, m) => s + m.cal, 0), protein: meals.reduce((s, m) => s + m.protein, 0), carbs: meals.reduce((s, m) => s + m.carbs, 0), fat: meals.reduce((s, m) => s + m.fat, 0), fiber: meals.reduce((s, m) => s + (m.fiber || 0), 0) };
  })() : null;

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput;
    setChatInput("");
    const newHistory = [...chatHistory, { role: "user", content: userMsg }];
    setChatHistory(newHistory);
    setChatLoading(true);
    try {
      const goalInfo = GOAL_INFO[profile.goal];
      const systemPrompt = `You are NutriAI, a world-class AI dietitian and nutrition coach. You are warm, scientific, and empathetic.

USER PROFILE:
- Name: ${profile.name || "User"}, Age: ${profile.age}y, Gender: ${profile.gender}
- Weight: ${profile.weight}kg, Height: ${profile.height}cm
- BMI: ${bmi} (${bmiCategory}), BMR: ${bmr} kcal, TDEE: ${tdee} kcal
- Goal: ${profile.goal} — ${goalInfo?.desc || ""}
- Diet Type: ${profile.diet}, Activity: ${profile.activity}
- Target Calories: ${targetCal(profile.goal)} kcal/day

TODAY'S MEAL PLAN:
- Breakfast: ${plan?.breakfast?.name || "none"} (${plan?.breakfast?.cal || 0} kcal)
- Lunch: ${plan?.lunch?.name || "none"} (${plan?.lunch?.cal || 0} kcal)
- Dinner: ${plan?.dinner?.name || "none"} (${plan?.dinner?.cal || 0} kcal)
- Snacks: ${plan?.snack1?.name || "none"}, ${plan?.snack2?.name || "none"}

INSTRUCTIONS:
- Be personalized, concise, actionable (3-5 sentences)
- Reference their meal plan when relevant
- Use metric units
- Add one specific tip per response`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newHistory.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await response.json();
      const reply = data.content?.map((c: any) => c.text || "").join("") || "I'm having trouble responding right now. Please try again!";
      setChatHistory(h => [...h, { role: "assistant", content: reply }]);
    } catch {
      setChatHistory(h => [...h, { role: "assistant", content: "Connection issue — please try again!" }]);
    }
    setChatLoading(false);
    setTimeout(() => chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" }), 100);
  };

  const handleRating = (food: string, val: number) => setRatings(r => ({ ...r, [food]: val }));
  const filled = profile.name && profile.age && profile.weight && profile.height && profile.goal && profile.diet && profile.activity;

  const handleDownloadPdf = () => {
    if (!plan || !totalNutrients) return;
    downloadMealPlanPdf({
      profile,
      plan,
      bmi,
      bmiCategory,
      bmr,
      tdee,
      targetCalories: targetCal(profile.goal),
      totalNutrients,
      goalInfo: GOAL_INFO[profile.goal],
    });
  };

  // ── ONBOARDING ──
  if (step === "onboard") return (
    <>
      <style>{globalStyles}</style>
      <div className="nutriai" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 16px", background: `radial-gradient(ellipse at 20% 20%, ${T.accentGlow} 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, ${T.goldGlow} 0%, transparent 50%), ${T.bg}` }}>
        <div style={{ width: "100%", maxWidth: 560 }}>
          <div className="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 16px", boxShadow: `0 0 32px ${T.accentGlow}` }}>🥗</div>
            <h1 className="sg" style={{ fontSize: 34, fontWeight: 800, color: T.text, letterSpacing: -1 }}>NutriAI <span style={{ color: T.accent }}>Pro</span></h1>
            <p style={{ color: T.textMuted, marginTop: 8, fontSize: 14 }}>Your intelligent nutrition & meal planning companion</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              {["8 Goal Plans", "AI Chat", "7-Day Planner", "Sleep & Schedule", "Exercise", "Grocery List", "Health Score", "PDF Export"].map(t => (
                <span key={t} style={{ background: `${T.accent}15`, color: T.accent, borderRadius: 99, padding: "4px 12px", fontSize: 11, fontWeight: 600, border: `1px solid ${T.accent}30` }}>{t}</span>
              ))}
            </div>
          </div>

          <div style={{ background: T.surface, borderRadius: 24, padding: 28, border: `1px solid ${T.border}`, boxShadow: `0 24px 64px rgba(0,0,0,0.4)` }}>
            <h2 className="sg" style={{ fontWeight: 700, fontSize: 16, color: T.text, marginBottom: 20 }}>Build Your Profile</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {([["Name", "name", "text", "Your name"], ["Age (yrs)", "age", "number", "e.g. 28"],
                ["Weight (kg)", "weight", "number", "e.g. 72"], ["Height (cm)", "height", "number", "e.g. 170"]
              ] as [string, keyof UserProfile, string, string][]).map(([label, key, type, ph]) => (
                <div key={key}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 6 }}>{label}</label>
                  <input type={type} placeholder={ph} value={profile[key]}
                    onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))}
                    style={{ width: "100%", borderRadius: 10, border: `1.5px solid ${T.border}`, padding: "10px 12px", fontSize: 14, background: T.card, color: T.text, transition: "border 0.2s" }}
                    onFocus={e => e.target.style.borderColor = T.accent}
                    onBlur={e => e.target.style.borderColor = T.border}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Gender</label>
              <div style={{ display: "flex", gap: 8 }}>
                {genders.map(g => (
                  <button key={g} onClick={() => setProfile(p => ({ ...p, gender: g }))} style={{ flex: 1, padding: "8px", borderRadius: 9, border: `1.5px solid ${profile.gender === g ? T.accent : T.border}`, background: profile.gender === g ? `${T.accent}18` : T.card, color: profile.gender === g ? T.accent : T.textMuted, fontSize: 13, fontWeight: 600 }}>{g}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Health Goal</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {goals.map(g => {
                  const info = GOAL_INFO[g];
                  const active = profile.goal === g;
                  return (
                    <button key={g} onClick={() => setProfile(p => ({ ...p, goal: g }))} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${active ? info.color : T.border}`, background: active ? `${info.color}15` : T.card, color: active ? info.color : T.textMuted, fontSize: 12, fontWeight: 600, textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{info.icon}</span>
                      <span style={{ lineHeight: 1.3 }}>{g}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {([["Dietary Type", "diet", diets], ["Activity Level", "activity", activities]] as [string, keyof UserProfile, string[]][]).map(([label, key, opts]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>{label}</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {opts.map(opt => (
                    <button key={opt} onClick={() => setProfile(p => ({ ...p, [key]: opt }))} style={{ padding: "7px 12px", borderRadius: 9, border: `1.5px solid ${profile[key] === opt ? T.accent : T.border}`, background: profile[key] === opt ? `${T.accent}18` : T.card, color: profile[key] === opt ? T.accent : T.textMuted, fontSize: 12, fontWeight: 600 }}>{opt}</button>
                  ))}
                </div>
              </div>
            ))}

            {bmi && (
              <div style={{ background: T.card, borderRadius: 12, padding: "14px 16px", marginBottom: 18, border: `1px solid ${T.accent}30` }}>
                <div style={{ fontSize: 11, color: T.accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>📊 Your Metrics</div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {([["BMI", `${bmi}`, bmiCategory], ["BMR", `${bmr}`, "kcal/day base"], ["TDEE", `${tdee}`, "kcal/day total"], ["Target", `${targetCal(profile.goal)}`, "kcal/day goal"]] as [string, string, string][]).map(([l, v, s]) => (
                    <div key={l}>
                      <div style={{ fontSize: 10, color: T.textFaint, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{l}</div>
                      <div className="sg" style={{ fontSize: 18, fontWeight: 800, color: T.accent }}>{v}</div>
                      <div style={{ fontSize: 10, color: T.textMuted }}>{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button className="glow-btn" onClick={generatePlan} disabled={!filled} style={{ width: "100%", padding: 14, borderRadius: 14, border: "none", background: filled ? `linear-gradient(135deg, ${T.accent}, ${T.accentDark})` : T.borderLight, color: filled ? "#0d1117" : T.textFaint, fontSize: 15, fontWeight: 800, boxShadow: filled ? `0 8px 24px ${T.accentGlow}` : "none", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: 0.3 }}>
              {filled ? "✨ Generate My AI Meal Plan" : "Complete your profile above"}
            </button>
          </div>
        </div>
      </div>
    </>
  );

  // ── LOADING ──
  if (loading) return (
    <>
      <style>{globalStyles}</style>
      <div className="nutriai" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at center, ${T.accentGlow} 0%, transparent 60%), ${T.bg}` }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: 24, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto 24px", animation: "spin 3s linear infinite" }}>🥗</div>
          <h2 className="sg" style={{ color: T.text, fontWeight: 800, fontSize: 22, marginBottom: 8 }}>Crafting your plan…</h2>
          {["Analysing your health profile...", `Processing ${profile.goal} parameters...`, "Optimising macro ratios...", "Personalising meal selections..."].map((msg, i) => (
            <div key={i} style={{ color: T.accent, fontSize: 13, padding: "5px 0", animation: `fadeUp 0.5s ${i * 0.4}s both`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ color: T.accentDark }}>✓</span> {msg}
            </div>
          ))}
        </div>
      </div>
    </>
  );

  // ── PLAN VIEW ──
  if (step === "plan" && plan && totalNutrients) {
    const goalInfo = GOAL_INFO[profile.goal];
    return (
      <>
        <style>{globalStyles}</style>
        <div className="nutriai">
          {/* Header */}
          <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 20px", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
            <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🥗</div>
              <div>
                <div className="sg" style={{ fontWeight: 800, fontSize: 15, color: T.text }}>NutriAI Pro</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>{profile.name ? `${profile.name}'s ` : ""}{profile.goal} Plan</div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button onClick={handleDownloadPdf} style={{ background: `${T.gold}15`, border: `1px solid ${T.gold}40`, color: T.gold, borderRadius: 9, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>📄 Download PDF</button>
                <button onClick={() => setStep("chat")} style={{ background: `${T.accent}15`, border: `1px solid ${T.accent}40`, color: T.accent, borderRadius: 9, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>💬 AI Chat</button>
                <button onClick={() => setStep("onboard")} style={{ background: T.card, border: `1px solid ${T.border}`, color: T.textMuted, borderRadius: 9, padding: "6px 12px", fontSize: 12, fontWeight: 600 }}>↩ Edit</button>
              </div>
            </div>
          </div>

          <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px 16px" }}>
            {/* Goal banner */}
            <div style={{ background: `linear-gradient(135deg, ${goalInfo.color}15, ${goalInfo.color}08)`, borderRadius: 14, padding: "14px 18px", border: `1px solid ${goalInfo.color}30`, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }} className="fade-up">
              <span style={{ fontSize: 28 }}>{goalInfo.icon}</span>
              <div>
                <div className="sg" style={{ fontWeight: 700, color: goalInfo.color, fontSize: 15 }}>{profile.goal}</div>
                <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>{goalInfo.desc}</div>
              </div>
              <div style={{ marginLeft: "auto", textAlign: "right" }}>
                <div className="sg" style={{ fontWeight: 800, fontSize: 18, color: T.accent }}>{targetCal(profile.goal)}</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>kcal target</div>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 18 }} className="fade-up">
              <StatCard icon="🔥" label="Calories" val={totalNutrients.cal} />
              <StatCard icon="💪" label="Protein" val={`${totalNutrients.protein}g`} color="#ff6b6b" />
              <StatCard icon="⚡" label="Carbs" val={`${totalNutrients.carbs}g`} color="#f0b429" />
              <StatCard icon="🥑" label="Fat" val={`${totalNutrients.fat}g`} color="#58a6ff" />
            </div>

            {/* Daily Motivation */}
            <DailyMotivation goal={profile.goal} />

            <MacroDonut {...totalNutrients} />

            {/* BMI Gauge */}
            {bmi && <BMIGauge bmi={+bmi} category={bmiCategory} />}

            {/* Health Score */}
            {bmi && (
              <HealthScore
                bmi={+bmi} goal={profile.goal} activity={profile.activity}
                fiber={totalNutrients.fiber} protein={totalNutrients.protein}
                targetCal={targetCal(profile.goal)} actualCal={totalNutrients.cal}
              />
            )}

            <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", marginBottom: 16, border: `1px solid ${T.border}` }}>
              <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 14 }}>📈 Nutritional Coverage</div>
              <NutrientBar label="Protein" value={totalNutrients.protein} max={profile.goal === "Muscle Gain" || profile.goal === "Athletic Endurance" ? 200 : 130} color="#ff6b6b" />
              <NutrientBar label="Carbohydrates" value={totalNutrients.carbs} max={profile.goal === "Athletic Endurance" ? 400 : 300} color="#f0b429" />
              <NutrientBar label="Fat" value={totalNutrients.fat} max={100} color="#58a6ff" />
              <NutrientBar label="Fiber" value={totalNutrients.fiber} max={38} color="#00d4aa" />
            </div>

            {/* Nutrient Deficiency Alerts */}
            <NutrientAlerts diet={profile.diet} goal={profile.goal} fiber={totalNutrients.fiber} protein={totalNutrients.protein} />

            <WaterTracker />

            {/* Calorie Burn Equivalent */}
            <CalorieBurnEquivalent calories={totalNutrients.cal} />

            {/* Sleep Recommendation */}
            <SleepRecommendation goal={profile.goal} />

            {/* Meal Time Reminder */}
            <MealTimeReminder goal={profile.goal} />

            {/* Exercise Recommendations */}
            <ExerciseRecommendations goal={profile.goal} weight={+profile.weight} />

            {/* Progress Projection */}
            <ProgressProjection goal={profile.goal} weight={+profile.weight} tdee={tdee} targetCal={targetCal(profile.goal)} />

            {/* 7-Day Weekly Meal Planner */}
            <WeeklyMealPlanner goal={profile.goal} />

            {/* Today's Meal sections */}
            <div style={{ background: `${T.accent}08`, borderRadius: 12, padding: "10px 14px", border: `1px solid ${T.accent}20`, marginBottom: 16 }}>
              <div className="sg" style={{ fontWeight: 700, fontSize: 14, color: T.accent }}>🍽️ Today's Detailed Meals</div>
            </div>

            {([["🌅 Breakfast", "🌅", [plan.breakfast]], ["☀️ Lunch", "☀️", [plan.lunch]], ["🌙 Dinner", "🌙", [plan.dinner]], ["🍎 Snacks", "🍎", [plan.snack1, plan.snack2].filter(Boolean)]] as [string, string, any[]][]).map(([title, icon, items]) => (
              <MealSection key={title} title={title} icon={icon} items={items} ratings={ratings} onRate={handleRating} />
            ))}

            {/* Grocery List */}
            <GroceryList plan={plan} />

            {Object.keys(ratings).length > 0 && (
              <div style={{ background: `${T.accent}10`, borderRadius: 12, padding: "12px 16px", border: `1px solid ${T.accent}30`, marginBottom: 16 }}>
                <div className="sg" style={{ fontWeight: 700, color: T.accent, fontSize: 13, marginBottom: 4 }}>🤖 Feedback captured — AI will adapt your next plan!</div>
                <div style={{ fontSize: 12, color: T.textMuted }}>{Object.entries(ratings).map(([f, v]) => `${f}: ${v > 0 ? "👍" : "👎"}`).join("  ·  ")}</div>
              </div>
            )}

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <button className="glow-btn" onClick={generatePlan} style={{ flex: 1, padding: 14, borderRadius: 14, border: "none", background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#0d1117", fontSize: 14, fontWeight: 800, boxShadow: `0 8px 24px ${T.accentGlow}`, fontFamily: "'Space Grotesk', sans-serif" }}>
                🔄 Regenerate Plan
              </button>
              <button onClick={handleDownloadPdf} style={{ padding: "14px 20px", borderRadius: 14, border: `1px solid ${T.gold}40`, background: `${T.gold}15`, color: T.gold, fontSize: 14, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif" }}>
                📄 PDF
              </button>
            </div>

            {bmi && (
              <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginTop: 16, marginBottom: 32 }}>
                <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 10 }}>👤 Profile Summary</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                  {([["BMI", `${bmi} (${bmiCategory})`], ["BMR", `${bmr} kcal`], ["TDEE", `${tdee} kcal`]] as [string, string][]).map(([l, v]) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: T.textFaint, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{l}</div>
                      <div className="sg" style={{ fontSize: 13, fontWeight: 700, color: T.gold, marginTop: 2 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  // ── CHAT VIEW ──
  if (step === "chat") {
    const quickQ = [
      "What should I eat before a workout?",
      "Why is protein so important for my goal?",
      "Can you suggest a healthy swap for my dinner?",
      "How much water should I drink today?",
      "What are the best foods for my goal?",
      "How can I manage my cravings?",
    ];
    return (
      <>
        <style>{globalStyles}</style>
        <div className="nutriai" style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
            <div>
              <div className="sg" style={{ fontWeight: 800, fontSize: 15, color: T.text }}>NutriAI Dietitian</div>
              <div style={{ fontSize: 11, color: T.accent }}>● Powered by Claude · Context-Aware</div>
            </div>
            <button onClick={() => setStep("plan")} style={{ marginLeft: "auto", background: T.card, border: `1px solid ${T.border}`, color: T.textMuted, borderRadius: 9, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>← Meal Plan</button>
          </div>

          {chatHistory.length === 0 && (
            <div style={{ padding: "16px 20px 0" }}>
              <div style={{ background: T.surface, borderRadius: 16, padding: "16px 18px", border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: 20, marginBottom: 8 }}>👋</div>
                <div className="sg" style={{ fontWeight: 700, color: T.text, marginBottom: 4 }}>Hi{profile.name ? ` ${profile.name}` : ""}! Ask me anything.</div>
                <div style={{ color: T.textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>I know your full profile, goal ({profile.goal}), and today's meals — ask me anything nutrition-related!</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {quickQ.map(q => (
                    <button key={q} onClick={() => setChatInput(q)} style={{ background: T.card, color: T.accent, border: `1px solid ${T.accent}30`, borderRadius: 9, padding: "6px 10px", fontSize: 11, fontWeight: 600 }}>{q}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={chatRef} className="scrollbar-hide" style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
            {chatHistory.map((msg, i) => (
              <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                {msg.role === "assistant" && <div style={{ fontSize: 22, marginRight: 8, alignSelf: "flex-end", marginBottom: 2 }}>🤖</div>}
                <div style={{ maxWidth: "78%", padding: "11px 15px", borderRadius: 16, background: msg.role === "user" ? `linear-gradient(135deg, ${T.accent}, ${T.accentDark})` : T.card, color: msg.role === "user" ? "#0d1117" : T.text, fontSize: 14, lineHeight: 1.65, border: msg.role === "assistant" ? `1px solid ${T.border}` : "none", borderBottomRightRadius: msg.role === "user" ? 4 : 16, borderBottomLeftRadius: msg.role === "assistant" ? 4 : 16, whiteSpace: "pre-wrap" }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 22 }}>🤖</div>
                <div style={{ background: T.card, borderRadius: 16, borderBottomLeftRadius: 4, padding: "12px 16px", border: `1px solid ${T.border}` }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    {[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: T.accent, animation: `bounce 1.2s ${i * 0.2}s infinite` }} />)}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "12px 20px 20px", background: T.surface, borderTop: `1px solid ${T.border}` }}>
            <div style={{ display: "flex", gap: 10 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Ask your AI dietitian anything..."
                style={{ flex: 1, borderRadius: 12, border: `1.5px solid ${T.border}`, padding: "11px 14px", fontSize: 14, background: T.card, color: T.text, transition: "border 0.2s" }}
                onFocus={e => e.target.style.borderColor = T.accent}
                onBlur={e => e.target.style.borderColor = T.border}
              />
              <button onClick={sendChat} disabled={chatLoading || !chatInput.trim()} style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#0d1117", border: "none", borderRadius: 12, padding: "11px 18px", fontSize: 18, boxShadow: `0 4px 14px ${T.accentGlow}`, opacity: (chatLoading || !chatInput.trim()) ? 0.4 : 1 }}>➤</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
}
