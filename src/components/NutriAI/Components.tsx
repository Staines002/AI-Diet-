import { useState } from "react";
import { T } from "./theme";
import { FoodItem } from "./data";

export function NutrientBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
        <span style={{ fontWeight: 600, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</span>
        <span style={{ fontWeight: 600, color }}>{value}g <span style={{ color: T.textFaint }}>/ {max}g</span></span>
      </div>
      <div style={{ background: T.borderLight, borderRadius: 99, height: 5, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 99, transition: "width 1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

export function FoodCard({ item, onRate, rated, idx }: { item: FoodItem; onRate?: (val: number) => void; rated?: number; idx: number }) {
  return (
    <div className="card-hover" style={{
      background: T.card, borderRadius: 14, padding: 16, marginBottom: 10,
      border: `1px solid ${T.border}`, cursor: "default", animation: `fadeUp 0.4s ${idx * 0.06}s ease both`,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ fontSize: 28, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", background: T.surface, borderRadius: 12, flexShrink: 0, border: `1px solid ${T.border}` }}>{item.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div>
              <div className="sg" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{item.name}</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>⏱ {item.time}</div>
            </div>
            <div style={{ background: `${T.accent}18`, color: T.accent, fontWeight: 700, fontSize: 12, borderRadius: 8, padding: "3px 10px", flexShrink: 0, border: `1px solid ${T.accent}33` }}>{item.cal} kcal</div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            {([["P", item.protein, "#ff6b6b"], ["C", item.carbs, "#f0b429"], ["F", item.fat, "#58a6ff"], ["Fiber", item.fiber, "#00d4aa"]] as [string, number, string][]).map(([l, v, c]) => (
              <div key={l} style={{ background: `${c}15`, color: c, borderRadius: 6, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>{l}: {v}g</div>
            ))}
          </div>
          {item.tags && (
            <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
              {item.tags.map(t => (
                <span key={t} className="tag" style={{ background: `${T.accent}12`, color: T.accent, border: `1px solid ${T.accent}25` }}>{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${T.borderLight}`, alignItems: "center" }}>
        <span style={{ fontSize: 11, color: T.textFaint, flex: 1 }}>Rate this meal:</span>
        {([["👍", 1], ["👎", -1]] as [string, number][]).map(([em, val]) => (
          <button key={em} onClick={() => onRate && onRate(val)} style={{
            border: `1px solid ${rated === val ? (val > 0 ? T.accent : T.red) : T.border}`,
            background: rated === val ? (val > 0 ? `${T.accent}20` : `${T.red}20`) : T.surface,
            borderRadius: 8, padding: "4px 12px", fontSize: 14,
          }}>{em}</button>
        ))}
      </div>
    </div>
  );
}

export function MealSection({ title, icon, items, onRate, ratings }: { title: string; icon: string; items: FoodItem[]; onRate: (name: string, val: number) => void; ratings: Record<string, number> }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 10, background: "none", border: "none",
        width: "100%", marginBottom: open ? 12 : 0, padding: "6px 0",
      }}>
        <span style={{ fontSize: 16, width: 34, height: 34, background: T.card, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${T.border}` }}>{icon}</span>
        <span className="sg" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{title}</span>
        <div style={{ flex: 1, height: 1, background: T.borderLight, marginLeft: 4 }} />
        <span style={{ fontSize: 14, color: T.accent, transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
      </button>
      {open && items.map((item, i) => item && (
        <FoodCard key={i} item={item} idx={i} rated={ratings?.[item.name]} onRate={v => onRate(item.name, v)} />
      ))}
    </div>
  );
}

export function StatCard({ icon, label, val, color }: { icon: string; label: string; val: string | number; sub?: string; color?: string }) {
  return (
    <div style={{ background: T.card, borderRadius: 12, padding: "14px 10px", textAlign: "center", border: `1px solid ${T.border}` }}>
      <div style={{ fontSize: 18, marginBottom: 2 }}>{icon}</div>
      <div className="sg" style={{ fontWeight: 800, fontSize: 16, color: color || T.accent }}>{val}</div>
      <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginTop: 1 }}>{label}</div>
    </div>
  );
}

export function WaterTracker() {
  const [cups, setCups] = useState(0);
  const goal = 8;
  const WATER_TIP = [
    "Drink a glass of water before each meal to aid digestion and control appetite.",
    "Carry a 750ml water bottle and aim to refill it twice daily.",
    "Herbal teas count toward hydration — try green tea for metabolism support.",
    "Add lemon or cucumber to water for extra antioxidants.",
    "Your urine should be pale yellow — that's your hydration check.",
  ];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text }}>💧 Daily Water Tracker</span>
        <span style={{ fontSize: 12, color: T.accent, fontWeight: 600 }}>{cups}/{goal} cups</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {Array.from({ length: goal }).map((_, i) => (
          <div key={i} onClick={() => setCups(i + 1)} style={{ flex: 1, height: 28, borderRadius: 6, cursor: "pointer", transition: "all 0.2s", background: i < cups ? "#58a6ff" : T.borderLight, border: `1px solid ${i < cups ? "#58a6ff" : T.border}` }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: T.textMuted }}>{WATER_TIP[cups % WATER_TIP.length]}</div>
    </div>
  );
}

export function MacroDonut({ cal, protein, carbs, fat }: { cal: number; protein: number; carbs: number; fat: number }) {
  const total = protein * 4 + carbs * 4 + fat * 9;
  const p = total > 0 ? Math.round((protein * 4 / total) * 100) : 0;
  const c = total > 0 ? Math.round((carbs * 4 / total) * 100) : 0;
  const f = 100 - p - c;
  const r = 42, cx = 60, cy = 60, stroke = 12;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const segs = [
    { pct: p, color: "#ff6b6b", label: "Protein" },
    { pct: c, color: "#f0b429", label: "Carbs" },
    { pct: Math.max(0, f), color: "#58a6ff", label: "Fat" },
  ];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 12 }}>📊 Macro Split</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg width={120} height={120} viewBox="0 0 120 120">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={T.borderLight} strokeWidth={stroke} />
          {segs.map((s, i) => {
            const dash = (s.pct / 100) * circ;
            const el = (
              <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={stroke}
                strokeDasharray={`${dash} ${circ}`} strokeDashoffset={-offset} strokeLinecap="round"
                transform={`rotate(-90 ${cx} ${cy})`} />
            );
            offset += dash;
            return el;
          })}
          <text x={cx} y={cy - 4} textAnchor="middle" fill={T.text} fontSize={16} fontWeight={700} fontFamily="Space Grotesk">{cal}</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill={T.textMuted} fontSize={9}>kcal</text>
        </svg>
        <div style={{ flex: 1 }}>
          {segs.map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 12, color: T.textMuted }}>{s.label}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: s.color }}>{s.pct}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SleepRecommendation({ goal }: { goal: string }) {
  const tips: Record<string, { hours: string; tip: string; foods: string[] }> = {
    "Weight Loss": { hours: "7–8 hours", tip: "Poor sleep increases ghrelin (hunger hormone). Prioritize sleep to reduce cravings.", foods: ["Chamomile tea", "Kiwi", "Almonds"] },
    "Muscle Gain": { hours: "8–9 hours", tip: "Growth hormone peaks during deep sleep — essential for muscle recovery.", foods: ["Casein protein", "Cottage cheese", "Tart cherry juice"] },
    "Maintenance": { hours: "7–8 hours", tip: "Consistent sleep schedule supports metabolic balance and energy.", foods: ["Warm milk", "Turkey", "Bananas"] },
    "Diabetes Management": { hours: "7–8 hours", tip: "Sleep deprivation impairs insulin sensitivity. Maintain regular sleep.", foods: ["Herbal tea", "Walnuts", "Whole grain crackers"] },
    "Heart Health": { hours: "7–8 hours", tip: "Less than 6 hours of sleep raises cardiovascular risk by 20%.", foods: ["Fatty fish", "Magnesium-rich foods", "Oatmeal"] },
    "Plant-Based Performance": { hours: "7–9 hours", tip: "Plant athletes need adequate sleep for amino acid synthesis and recovery.", foods: ["Hemp seed milk", "Tart cherries", "Pumpkin seeds"] },
    "Senior Vitality": { hours: "7–8 hours", tip: "Quality sleep supports cognitive function and bone density in seniors.", foods: ["Warm milk", "Banana", "Honey"] },
    "Athletic Endurance": { hours: "8–10 hours", tip: "Elite athletes sleep 9+ hours. Sleep is your #1 recovery tool.", foods: ["Tart cherry juice", "Casein shake", "Rice + turkey"] },
  };
  const data = tips[goal] || tips["Maintenance"];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
        🌙 Sleep Recommendation
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 12 }}>
        <div style={{ background: `${T.purple}18`, borderRadius: 12, padding: "12px 16px", textAlign: "center", border: `1px solid ${T.purple}30`, minWidth: 90 }}>
          <div className="sg" style={{ fontWeight: 800, fontSize: 18, color: T.purple }}>{data.hours}</div>
          <div style={{ fontSize: 10, color: T.textMuted, marginTop: 2 }}>Recommended</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: T.text, lineHeight: 1.5, marginBottom: 8 }}>{data.tip}</div>
          <div style={{ fontSize: 11, color: T.textFaint }}>💡 Avoid caffeine after 2 PM · No screens 30 min before bed</div>
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${T.borderLight}`, paddingTop: 10 }}>
        <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 6, fontWeight: 600 }}>🍵 Sleep-Supporting Foods:</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {data.foods.map(f => (
            <span key={f} style={{ background: `${T.purple}12`, color: T.purple, borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 600, border: `1px solid ${T.purple}25` }}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MealTimeReminder({ goal }: { goal: string }) {
  const schedules: Record<string, { meal: string; time: string; icon: string }[]> = {
    "Weight Loss": [
      { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
      { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
      { meal: "Snack", time: "3:30 PM", icon: "🍎" },
      { meal: "Dinner", time: "6:30 PM", icon: "🌙" },
    ],
    "Muscle Gain": [
      { meal: "Breakfast", time: "7:00 AM", icon: "🌅" },
      { meal: "Mid-Morning Snack", time: "10:00 AM", icon: "💪" },
      { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
      { meal: "Pre-Workout", time: "4:00 PM", icon: "⚡" },
      { meal: "Dinner", time: "7:30 PM", icon: "🌙" },
    ],
    "Maintenance": [
      { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
      { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
      { meal: "Snack", time: "4:00 PM", icon: "🍎" },
      { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
    ],
    "Diabetes Management": [
      { meal: "Breakfast", time: "7:30 AM", icon: "🌅" },
      { meal: "Mid-Morning", time: "10:00 AM", icon: "🩺" },
      { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
      { meal: "Afternoon Snack", time: "3:30 PM", icon: "🍎" },
      { meal: "Dinner", time: "6:00 PM", icon: "🌙" },
    ],
    "Heart Health": [
      { meal: "Breakfast", time: "7:30 AM", icon: "🌅" },
      { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
      { meal: "Snack", time: "4:00 PM", icon: "🍎" },
      { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
    ],
    "Plant-Based Performance": [
      { meal: "Breakfast", time: "7:00 AM", icon: "🌅" },
      { meal: "Mid-Morning", time: "10:00 AM", icon: "🌱" },
      { meal: "Lunch", time: "1:00 PM", icon: "☀️" },
      { meal: "Pre-Workout", time: "4:00 PM", icon: "⚡" },
      { meal: "Dinner", time: "7:30 PM", icon: "🌙" },
    ],
    "Senior Vitality": [
      { meal: "Breakfast", time: "8:00 AM", icon: "🌅" },
      { meal: "Mid-Morning", time: "10:30 AM", icon: "☕" },
      { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
      { meal: "Snack", time: "3:00 PM", icon: "🍎" },
      { meal: "Dinner", time: "5:30 PM", icon: "🌙" },
    ],
    "Athletic Endurance": [
      { meal: "Pre-Training", time: "6:30 AM", icon: "⚡" },
      { meal: "Post-Training", time: "9:00 AM", icon: "💪" },
      { meal: "Lunch", time: "12:30 PM", icon: "☀️" },
      { meal: "Fuel", time: "3:30 PM", icon: "🍌" },
      { meal: "Dinner", time: "7:00 PM", icon: "🌙" },
    ],
  };
  const schedule = schedules[goal] || schedules["Maintenance"];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
        ⏰ Meal Time Schedule
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {schedule.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: i < schedule.length - 1 ? `1px solid ${T.borderLight}` : "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `${T.accent}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{s.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{s.meal}</div>
            </div>
            <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.accent }}>{s.time}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: T.textFaint, background: `${T.gold}10`, borderRadius: 8, padding: "8px 10px", border: `1px solid ${T.gold}20` }}>
        💡 Consistency is key! Try to eat within ±30 minutes of these times for optimal metabolism.
      </div>
    </div>
  );
}
