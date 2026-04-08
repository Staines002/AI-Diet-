export const T = {
  bg: "#0d1117",
  surface: "#161b22",
  card: "#1c2330",
  border: "#30363d",
  borderLight: "#21262d",
  accent: "#00d4aa",
  accentDark: "#00a887",
  accentGlow: "rgba(0,212,170,0.15)",
  gold: "#f0b429",
  goldGlow: "rgba(240,180,41,0.15)",
  text: "#e6edf3",
  textMuted: "#8b949e",
  textFaint: "#484f58",
  red: "#ff6b6b",
  blue: "#58a6ff",
  purple: "#bc8cff",
};

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; background: ${T.bg}; color: ${T.text}; }
  .nutriai { font-family: 'Inter', sans-serif; min-height: 100vh; background: ${T.bg}; color: ${T.text}; }
  .sg { font-family: 'Space Grotesk', sans-serif; }
  input:focus, button:focus { outline: none; }
  button { font-family: 'Inter', sans-serif; cursor: pointer; transition: all 0.18s; }
  input { font-family: 'Inter', sans-serif; }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes bounce { 0%,80%,100% { transform:translateY(0); } 40% { transform:translateY(-5px); } }
  @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
  @keyframes glow { 0%,100% { box-shadow: 0 0 8px rgba(0,212,170,0.2); } 50% { box-shadow: 0 0 20px rgba(0,212,170,0.5); } }
  .fade-up { animation: fadeUp 0.45s ease both; }
  .glow-btn:hover { box-shadow: 0 0 24px rgba(0,212,170,0.4) !important; transform: translateY(-1px); }
  .card-hover:hover { background: #202836 !important; border-color: ${T.accent} !important; transform: translateY(-2px); transition: all 0.2s; }
  .tag { display:inline-flex; align-items:center; padding:2px 8px; border-radius:99px; font-size:10px; font-weight:600; letter-spacing:0.3px; }
`;
