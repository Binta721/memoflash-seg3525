import { useState, useEffect } from "react";

const COLORS = {
  cream: "#FBF6EE",
  coral: "#E8705A",
  teal: "#2D8B82",
  navy: "#1E3A3A",
  yellow: "#F2B441",
  white: "#ffffff",
  muted: "#7A8580",
};

const NIVEAUX = {
  debutant: { label: "Débutant", paires: 6, cols: 4 },
  avance: { label: "Avancé", paires: 8, cols: 4 },
};

const THEMES = {
  animaux: ["🦁", "🐼", "🦊", "🐸", "🐙", "🦋", "🐢", "🦉", "🐳", "🦒"],
  formes: ["🔴", "🟢", "🔵", "🟡", "🟣", "🟠", "⬛", "⬜", "🔺", "⭐"],
};

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(niveau, theme) {
  const symboles = THEMES[theme].slice(0, NIVEAUX[niveau].paires);
  const deck = shuffle([...symboles, ...symboles]).map((symbole, i) => ({
    id: i,
    symbole,
    revele: false,
    trouve: false,
  }));
  return deck;
}

// ── Styles ──────────────────────────────────────────
const S = {
  app: { minHeight: "100vh", fontFamily: "'DM Sans', Arial, sans-serif", background: COLORS.cream },

  navbar: { background: COLORS.navy, padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  navBrand: { fontSize: 20, fontWeight: 800, color: COLORS.yellow, fontFamily: "Georgia, serif", letterSpacing: "-0.02em" },
  navSub: { fontSize: 11, color: "#9fb3b0", letterSpacing: "0.05em" },

  hero: { textAlign: "center", padding: "48px 24px 32px" },
  heroTitle: { fontSize: 38, fontWeight: 800, color: COLORS.navy, fontFamily: "Georgia, serif", marginBottom: 10 },
  heroSub: { fontSize: 14, color: COLORS.muted, maxWidth: 420, margin: "0 auto" },

  configBox: { maxWidth: 480, margin: "32px auto", background: COLORS.white, borderRadius: 16, padding: 28, boxShadow: "0 4px 24px rgba(30,58,58,0.08)" },
  label: { fontSize: 12, fontWeight: 700, color: COLORS.navy, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10, display: "block" },
  optionsRow: { display: "flex", gap: 10, marginBottom: 24 },
  optionBtn: { flex: 1, padding: "14px 8px", borderRadius: 10, border: `2px solid #e8e2d5`, background: COLORS.white, cursor: "pointer", fontSize: 13, fontWeight: 600, color: COLORS.navy, textAlign: "center" },
  optionBtnActive: { flex: 1, padding: "14px 8px", borderRadius: 10, border: `2px solid ${COLORS.coral}`, background: "#fdf0ed", cursor: "pointer", fontSize: 13, fontWeight: 700, color: COLORS.coral, textAlign: "center" },
  startBtn: { width: "100%", padding: 16, borderRadius: 10, border: "none", background: COLORS.coral, color: COLORS.white, fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 4 },

  gameHeader: { display: "flex", justifyContent: "center", gap: 32, padding: "20px 24px", flexWrap: "wrap" },
  statBox: { textAlign: "center" },
  statNum: { fontSize: 26, fontWeight: 800, color: COLORS.teal, fontFamily: "Georgia, serif" },
  statLabel: { fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.06em" },

  grid: { display: "grid", gap: 12, maxWidth: 460, margin: "0 auto 40px", padding: "0 20px" },
  card: { aspectRatio: "1", borderRadius: 14, background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.navy})`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 28, boxShadow: "0 3px 10px rgba(0,0,0,0.15)", transition: "transform 0.15s", userSelect: "none" },
  cardRevealed: { aspectRatio: "1", borderRadius: 14, background: COLORS.white, border: `2px solid ${COLORS.yellow}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 32, boxShadow: "0 3px 10px rgba(0,0,0,0.1)", userSelect: "none" },
  cardFound: { aspectRatio: "1", borderRadius: 14, background: "#e8f5f0", border: `2px solid ${COLORS.teal}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "default", fontSize: 32, opacity: 0.7, userSelect: "none" },

  feedbackBanner: { textAlign: "center", padding: "8px 0", fontSize: 13, fontWeight: 600, minHeight: 24 },

  endBox: { textAlign: "center", padding: "60px 24px", maxWidth: 440, margin: "0 auto" },
  endEmoji: { fontSize: 56, marginBottom: 16 },
  endTitle: { fontSize: 26, fontWeight: 800, color: COLORS.navy, fontFamily: "Georgia, serif", marginBottom: 10 },
  endSub: { fontSize: 14, color: COLORS.muted, marginBottom: 28 },
  recapRow: { display: "flex", justifyContent: "space-between", background: COLORS.white, borderRadius: 10, padding: "12px 18px", marginBottom: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" },
  recapLabel: { fontSize: 12, color: COLORS.muted },
  recapVal: { fontSize: 14, fontWeight: 700, color: COLORS.navy },
  replayBtn: { padding: "14px 32px", borderRadius: 10, border: "none", background: COLORS.coral, color: COLORS.white, fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 12 },

  footer: { textAlign: "center", padding: "20px 24px", background: COLORS.navy, marginTop: 20 },
  footerText: { fontSize: 11, color: "#9fb3b0" },
};

export default function App() {
  const [ecran, setEcran] = useState("config"); // config | jeu | fin
  const [niveau, setNiveau] = useState("debutant");
  const [theme, setTheme] = useState("animaux");
  const [cartes, setCartes] = useState([]);
  const [retournees, setRetournees] = useState([]);
  const [paireTrouvees, setPaireTrouvees] = useState(0);
  const [essais, setEssais] = useState(0);
  const [temps, setTemps] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [bloque, setBloque] = useState(false);

  useEffect(() => {
    if (ecran !== "jeu") return;
    const interval = setInterval(() => setTemps(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [ecran]);

  const démarrer = () => {
    setCartes(buildDeck(niveau, theme));
    setRetournees([]);
    setPaireTrouvees(0);
    setEssais(0);
    setTemps(0);
    setFeedback("");
    setEcran("jeu");
  };

  const cliquerCarte = (id) => {
    if (bloque) return;
    if (retournees.includes(id)) return;
    if (cartes.find(c => c.id === id)?.trouve) return;
    if (retournees.length === 2) return;

    const nouvelles = [...retournees, id];
    setRetournees(nouvelles);

    if (nouvelles.length === 2) {
      setEssais(e => e + 1);
      const [id1, id2] = nouvelles;
      const c1 = cartes.find(c => c.id === id1);
      const c2 = cartes.find(c => c.id === id2);

      if (c1.symbole === c2.symbole) {
        setFeedback("✓ Belle trouvaille !");
        setBloque(true);
        setTimeout(() => {
          setCartes(prev => prev.map(c => (c.id === id1 || c.id === id2) ? { ...c, trouve: true } : c));
          setRetournees([]);
          setPaireTrouvees(p => p + 1);
          setFeedback("");
          setBloque(false);
        }, 600);
      } else {
        setFeedback("Pas cette fois, réessaie !");
        setBloque(true);
        setTimeout(() => {
          setRetournees([]);
          setFeedback("");
          setBloque(false);
        }, 900);
      }
    }
  };

  useEffect(() => {
    if (ecran === "jeu" && cartes.length > 0 && paireTrouvees === NIVEAUX[niveau].paires) {
      setTimeout(() => setEcran("fin"), 700);
    }
  }, [paireTrouvees]);

  const score = essais > 0 ? Math.round((NIVEAUX[niveau].paires / essais) * 100) : 100;

  return (
    <div style={S.app}>
      <nav style={S.navbar}>
        <div>
          <div style={S.navBrand}>MemoFlash</div>
          <div style={S.navSub}>Jeu de mémoire et de paires</div>
        </div>
      </nav>

      {ecran === "config" && (
        <>
          <div style={S.hero}>
            <h1 style={S.heroTitle}>Entraîne ta mémoire</h1>
            <p style={S.heroSub}>Retrouve toutes les paires cachées le plus rapidement possible. Choisis ton niveau et ton thème pour commencer.</p>
          </div>

          <div style={S.configBox}>
            <label style={S.label}>Niveau</label>
            <div style={S.optionsRow}>
              {Object.entries(NIVEAUX).map(([key, val]) => (
                <div key={key} style={niveau === key ? S.optionBtnActive : S.optionBtn} onClick={() => setNiveau(key)}>
                  {val.label}<br /><span style={{ fontSize: 11, opacity: 0.7 }}>{val.paires} paires</span>
                </div>
              ))}
            </div>

            <label style={S.label}>Thème</label>
            <div style={S.optionsRow}>
              {Object.keys(THEMES).map(key => (
                <div key={key} style={theme === key ? S.optionBtnActive : S.optionBtn} onClick={() => setTheme(key)}>
                  {key === "animaux" ? "🦁 Animaux" : "🔴 Formes"}
                </div>
              ))}
            </div>

            <button style={S.startBtn} onClick={démarrer}>Commencer la partie</button>
          </div>
        </>
      )}

      {ecran === "jeu" && (
        <>
          <div style={S.gameHeader}>
            <div style={S.statBox}><div style={S.statNum}>{paireTrouvees}/{NIVEAUX[niveau].paires}</div><div style={S.statLabel}>Paires</div></div>
            <div style={S.statBox}><div style={S.statNum}>{essais}</div><div style={S.statLabel}>Essais</div></div>
            <div style={S.statBox}><div style={S.statNum}>{temps}s</div><div style={S.statLabel}>Temps</div></div>
          </div>

          <div style={{ ...S.feedbackBanner, color: feedback.startsWith("✓") ? COLORS.teal : COLORS.coral }}>{feedback}</div>

          <div style={{ ...S.grid, gridTemplateColumns: `repeat(${NIVEAUX[niveau].cols}, 1fr)` }}>
            {cartes.map(c => {
              const estRevelee = retournees.includes(c.id) || c.trouve;
              return (
                <div
                  key={c.id}
                  style={c.trouve ? S.cardFound : estRevelee ? S.cardRevealed : S.card}
                  onClick={() => cliquerCarte(c.id)}
                >
                  {estRevelee ? c.symbole : "?"}
                </div>
              );
            })}
          </div>
        </>
      )}

      {ecran === "fin" && (
        <div style={S.endBox}>
          <div style={S.endEmoji}>🏆</div>
          <h2 style={S.endTitle}>Partie terminée !</h2>
          <p style={S.endSub}>Toutes les paires ont été trouvées.</p>

          <div style={S.recapRow}><span style={S.recapLabel}>Niveau</span><span style={S.recapVal}>{NIVEAUX[niveau].label}</span></div>
          <div style={S.recapRow}><span style={S.recapLabel}>Thème</span><span style={S.recapVal}>{theme === "animaux" ? "🦁 Animaux" : "🔴 Formes"}</span></div>
          <div style={S.recapRow}><span style={S.recapLabel}>Temps</span><span style={S.recapVal}>{temps} secondes</span></div>
          <div style={S.recapRow}><span style={S.recapLabel}>Essais</span><span style={S.recapVal}>{essais}</span></div>
          <div style={S.recapRow}><span style={S.recapLabel}>Précision</span><span style={S.recapVal}>{score}%</span></div>

          <button style={S.replayBtn} onClick={() => setEcran("config")}>Rejouer</button>
        </div>
      )}

      <footer style={S.footer}>
        <p style={S.footerText}>Conçu par Binta Bah — SEG3525 · Université d'Ottawa · Été 2026</p>
      </footer>
    </div>
  );
}
