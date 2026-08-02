import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Home, Gift, QrCode, Dices, Newspaper, Bell, ChevronRight, ChevronLeft, ChevronDown,
  User, Store, Building2, Utensils, ShoppingBag, Gem, Footprints, MessageSquare,
  Flame, Users, Coins, Car, Headphones, CalendarCheck, Wrench, Sparkles, Truck,
  Lock, Check, X, ArrowLeft, Share2, Heart, Tag, Crown, Wallet, TrendingUp,
  Ticket, Smartphone, Monitor, MessageCircle, Copy, LogOut, Info, Zap, Trophy,
  ScanLine, MapPin, ArrowUpRight, RotateCw, Briefcase, Search, Plus, Minus,
} from "lucide-react";

/* ============================================================================
   M3M 360 — Retail Loyalty Programme · interactive demo
   Data model is taken from the programme deck:
     · slide "Member Tier Criteria"      -> PERSONAS (segments, enrolment, tiers)
     · slide "Earn"                      -> EARN
     · slide "Burn Mechanisms"           -> BURN
     · slide "Engagement Engine" (x2)    -> campaigns, gamification, brand feed
     · slide "M3M Commercial Portfolio"  -> MALLS (12 operational retail malls)
   Tenant names, offers and feed copy are ILLUSTRATIVE placeholders.
   ========================================================================== */

const C = {
  ink: "#0B0B0C",
  ink2: "#141416",
  ink3: "#1C1B1D",
  card: "#231F20",       // M3M Black
  bone: "#EDE8DD",
  mute: "#938E85",
  mute2: "#6B665F",
  foil: "#C9A227",
  foilHi: "#F0D67A",
  foilDim: "#7A6218",
  line: "rgba(201,162,39,0.16)",
  line2: "rgba(237,232,221,0.08)",
  blue: "#005BAA",       // M3M Blue
  blueHi: "#4C9BE0",
  green: "#50B848",      // M3M Green
  greenHi: "#87DC7E",
};

const F = {
  disp: "'Bodoni Moda', 'Didot', Georgia, serif",
  ui: "Aptos, 'Inter', -apple-system, 'Segoe UI', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace",
};

/* ---------- tiers ---------- */
const TIER_ORDER = ["SILVER", "GOLD", "PLATINUM", "BLACK"];
const TIERS = {
  SILVER: { label: "Silver", foil: "#D6DBE0", foil2: "#8E979F", glow: "rgba(214,219,224,.20)", emblem: null },
  GOLD: { label: "Gold", foil: "#E9C25B", foil2: "#A9832A", glow: "rgba(233,194,91,.26)", emblem: null },
  PLATINUM: { label: "Platinum", foil: "#F2F4F7", foil2: "#A7AEB6", glow: "rgba(242,244,247,.20)", emblem: "star" },
  BLACK: { label: "Black", foil: "#F0D67A", foil2: "#B08C22", glow: "rgba(240,214,122,.30)", emblem: "crown" },
};

/* ---------- member segments (slide: Member Tier Criteria) ---------- */
const PERSONAS = {
  CLIENT: {
    key: "CLIENT", label: "Client", sub: "Walk-in shopper", basis: "by quarterly spend",
    enrol: "Self-enrolment, auto on shopping", enrolShort: "Self-enrol", icon: ShoppingBag,
    tiers: { SILVER: "₹0", GOLD: "₹25,000 / quarter", PLATINUM: "₹75,000 / quarter", BLACK: "₹2,00,000 / quarter" },
  },
  CP: {
    key: "CP", label: "Channel Partner", sub: "Registered sales", basis: "by registered sales",
    enrol: "Pre-enrolled, WhatsApp consent", enrolShort: "Pre-enrolled", icon: Briefcase,
    tiers: { GOLD: "CP Category D", PLATINUM: "CP Category B + C", BLACK: "CP Category A" },
  },
  RESIDENT: {
    key: "RESIDENT", label: "Resident", sub: "M3M & Smart World", basis: "by ownership",
    enrol: "Pre-enrolled, verified by M3M", enrolShort: "Pre-enrolled", icon: Building2,
    tiers: { PLATINUM: "All M3M & SW residents", BLACK: "M3M & SW multiple property owners" },
  },
  EMPLOYEE: {
    key: "EMPLOYEE", label: "Employee", sub: "By M3M grade", basis: "by grade",
    enrol: "Pre-enrolled, booking form consent", enrolShort: "Pre-enrolled", icon: User,
    tiers: { GOLD: "Executive → AGM", PLATINUM: "DGM → AVP", BLACK: "VP & above" },
  },
};

/* ---------- 12 operational retail malls (slide: M3M Commercial Portfolio) ---------- */
const MALLS = [
  { n: "M3M 65th Avenue", short: "65th Avenue", type: "Retail", mgmt: "Abante", pos: true },
  { n: "M3M Broadway", short: "Broadway", type: "Office + Retail", mgmt: "Abante", pos: true },
  { n: "M3M IFC", short: "IFC", type: "Office + Retail", mgmt: "Abante", pos: true },
  { n: "M3M Corner Walk", short: "Corner Walk", type: "Office + Retail", mgmt: "Abante", pos: true },
  { n: "M3M Atrium 57", short: "Atrium 57", type: "Retail", mgmt: "Abante", pos: true },
  { n: "M3M Urbana Premium", short: "Urbana Premium", type: "Office + Retail", mgmt: "Abante", pos: true },
  { n: "M3M Route 65", short: "Route 65", type: "Retail", mgmt: "CBRE", pos: true },
  { n: "M3M Paragon 57", short: "Paragon 57", type: "Retail", mgmt: "Abante", pos: false },
  { n: "M3M Cosmopolitan", short: "Cosmopolitan", type: "Office + Retail", mgmt: "Abante", pos: false },
  { n: "M3M Urbana", short: "Urbana", type: "Office + Retail", mgmt: "Abante", pos: false },
  { n: "M3M Privé 73", short: "Privé 73", type: "Retail", mgmt: "Abante", pos: false },
  { n: "M3M Tee Point", short: "Tee Point", type: "Office + Retail", mgmt: "Abante", pos: false },
];

/* ---------- earn (slide: Earn) ---------- */
const EARN = [
  { g: "spend", icon: Utensils, t: "Mall F&B spends", s: "Lower rate where F&B dominates the mix", v: { SILVER: "3%", GOLD: "4%", PLATINUM: "5%", BLACK: "6%" } },
  { g: "spend", icon: ShoppingBag, t: "Retail & leisure spends", s: "Higher reward for non-F&B", v: { SILVER: "5%", GOLD: "6%", PLATINUM: "7%", BLACK: "7%" } },
  { g: "spend", icon: Gem, t: "High-value & luxury spends", s: "Split rate at the ₹10k / ₹50k marks", v: { SILVER: "1% / 0.5%", GOLD: "1% / 0.5%", PLATINUM: "1.5% / 0.75%", BLACK: "2% / 1%" } },
  { g: "visit", icon: Footprints, t: "Weekday visit reward", s: "Pulls footfall into Monday–Thursday", v: { SILVER: "10 pts", GOLD: "10 pts", PLATINUM: "20 pts", BLACK: "50 pts" } },
  { g: "visit", icon: MessageSquare, t: "Review or survey", s: "Drives organic positive reviews", v: { SILVER: "10 pts", GOLD: "10 pts", PLATINUM: "15 pts", BLACK: "15 pts" } },
  { g: "visit", icon: Flame, t: "App engagement streak", s: "Weekly, keeps eyes on the brand feed", v: { SILVER: "10 pts", GOLD: "10 pts", PLATINUM: "10 pts", BLACK: "10 pts" } },
  { g: "adv", icon: Users, t: "Referral — new member", s: "Grows the membership base", v: { SILVER: "100 pts", GOLD: "100 pts", PLATINUM: "150 pts", BLACK: "200 pts" } },
  { g: "adv", icon: Coins, t: "Referral — property booking", s: "Credited on verified booking only", v: { SILVER: "—", GOLD: "10,000 pts", PLATINUM: "15,000 pts", BLACK: "20,000 pts" } },
];
const EARN_GROUPS = {
  spend: { label: "Spend", note: "Earns on the bill", color: C.blueHi },
  visit: { label: "Visit & engagement", note: "Non-transactional — the visit itself earns", color: "#E08A3C" },
  adv: { label: "Advocacy", note: "Members bringing members", color: C.greenHi },
};

/* spend rates used by the scan flow */
const SPEND_RATES = {
  fnb: { label: "Mall F&B", icon: Utensils, r: { SILVER: 0.03, GOLD: 0.04, PLATINUM: 0.05, BLACK: 0.06 } },
  retail: { label: "Retail & leisure", icon: ShoppingBag, r: { SILVER: 0.05, GOLD: 0.06, PLATINUM: 0.07, BLACK: 0.07 } },
  lux: {
    label: "High-value & luxury", icon: Gem,
    r: { SILVER: 0.01, GOLD: 0.01, PLATINUM: 0.015, BLACK: 0.02 },
    r2: { SILVER: 0.005, GOLD: 0.005, PLATINUM: 0.0075, BLACK: 0.01 },
  },
};

/* ---------- burn (slide: Burn Mechanisms & Redemption) ---------- */
const BURN = [
  { id: "fnb", icon: Utensils, t: "Mall F&B & retail", cost: 0, costLabel: "1 pt = ₹1", ch: "In-mall POS / QR scan", tiers: TIER_ORDER, note: "Burns straight against any F&B or retail bill", open: true },
  { id: "park", icon: Car, t: "Parking & valet", cost: 80, costLabel: "60–80 pts", ch: "On-ground / in-app", tiers: TIER_ORDER, note: "Platinum: parking complimentary · Black: valet complimentary", free: ["PLATINUM", "BLACK"] },
  { id: "cat", icon: Gift, t: "Curated catalogue & partner brands", cost: 0, costLabel: "Catalogue price", ch: "App / in-store", tiers: TIER_ORDER, note: "Points redeem against the curated brand catalogue", open: true },
  { id: "conc", icon: Headphones, t: "Dedicated concierge line", cost: 100, ch: "In-house (phone / app)", tiers: ["BLACK"], note: "Direct line, 24×7" },
  { id: "dine", icon: CalendarCheck, t: "Dining & event bookings", cost: 100, ch: "Vendor partner (app / WhatsApp)", tiers: ["GOLD", "PLATINUM", "BLACK"], note: "Priority tables and event reservations" },
  { id: "home", icon: Wrench, t: "Home services referrals", cost: 100, ch: "Curated partner network", tiers: ["PLATINUM", "BLACK"], note: "Residents-only vetted service directory" },
  { id: "shop", icon: Sparkles, t: "Personal shopper", cost: 600, ch: "Hybrid (in-person staff)", tiers: ["PLATINUM", "BLACK"], note: "Dedicated fashion and lifestyle curator" },
  { id: "qc", icon: Truck, t: "Quick commerce", cost: 800, ch: "Vendor + mall staff", tiers: ["GOLD", "PLATINUM", "BLACK"], note: "Shop, drop your bags, we deliver home" },
];

/* ---------- illustrative content ---------- */
const OFFERS = [
  { id: "o1", brand: "One8 Commune", cat: "Dining", head: "2x points on weekday dinner", sub: "Mon–Thu, 7pm onward", tag: "2X", tone: "gold" },
  { id: "o2", brand: "Kalyan Jewellers", cat: "Luxury", head: "E-gift card from 50 pts", sub: "Redeem in app, use in store", tag: "GIFT", tone: "blue" },
  { id: "o3", brand: "Nature's Basket", cat: "Grocery", head: "₹300 off on ₹2,500", sub: "Members only, one per week", tag: "DEAL", tone: "green" },
  { id: "o4", brand: "MANGO", cat: "Fashion", head: "Early access to the new drop", sub: "Gold and above", tag: "EARLY", tone: "gold" },
  { id: "o5", brand: "Carnival Cinemas", cat: "Leisure", head: "Free upgrade to recliner", sub: "Platinum and above", tag: "UPGRADE", tone: "blue" },
];

const FEED = [
  { id: "f1", brand: "Starbucks", tag: "Food & Beverages", when: "Today, 11:23", head: "The new cold brew flight is here", body: "Three roasts, one tray. Sampling counter open all weekend at the atrium kiosk.", likes: 24, tone: "#6E5B3E" },
  { id: "f2", brand: "MANGO", tag: "Fashion", when: "Today, 09:40", head: "Autumn drop lands Friday", body: "Members get the preview link 24 hours early. Tap to add it to your inbox.", likes: 61, tone: "#3E4A6E" },
  { id: "f3", brand: "One8 Commune", tag: "Food & Beverages", when: "Yesterday", head: "Chef's table, eight seats", body: "Six-course tasting menu every Thursday. Priority booking for Gold and above.", likes: 88, tone: "#6E3E4A" },
  { id: "f4", brand: "Nature's Basket", tag: "Grocery", when: "Yesterday", head: "Weekend farmers' bench", body: "Hill produce, cheese counter and a live sourdough bake from 8am Saturday.", likes: 37, tone: "#3E6E4A" },
  { id: "f5", brand: "Carnival Cinemas", tag: "Leisure", when: "2 days ago", head: "Midweek matinee, members' rate", body: "Any show before 4pm, Monday to Thursday. Scan at the counter to apply.", likes: 19, tone: "#4A3E6E" },
];
const FEED_TAGS = ["All", "Food & Beverages", "Fashion", "Grocery", "Leisure"];

const QUIZ = [
  { q: "Guess the mall — where can you find One8 Commune dining?", a: ["M3M 65th Avenue", "M3M Broadway", "M3M IFC", "M3M Corner Walk"], c: 2 },
  { q: "Which tier unlocks the dedicated 24×7 concierge line?", a: ["Silver", "Gold", "Platinum", "Black"], c: 3 },
  { q: "How much is one mPoint worth when you redeem it?", a: ["₹0.25", "₹0.50", "₹1", "₹2"], c: 2 },
];

const WHEEL = [
  { pts: 25, label: "25" }, { pts: 10, label: "10" }, { pts: 100, label: "100" }, { pts: 15, label: "15" },
  { pts: 50, label: "50" }, { pts: 10, label: "10" }, { pts: 250, label: "250" }, { pts: 20, label: "20" },
];

const SURVEY = [
  { q: "How easy was it to find what you came for today?", a: ["Very easy", "Easy", "Took a while", "Couldn't find it"] },
  { q: "Which category should this mall add next?", a: ["More dining", "Kidswear", "Electronics", "Wellness"] },
  { q: "Would you come back on a weekday for double points?", a: ["Definitely", "Probably", "Unlikely"] },
];

/* ---------- helpers ---------- */
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const num = (n) => Number(n).toLocaleString("en-IN");
const uid = () => Math.random().toString(36).slice(2, 9);
const tierOf = (p) => TIER_ORDER.filter((t) => PERSONAS[p].tiers[t]);
const rank = (t) => TIER_ORDER.indexOf(t);
const START_PTS = { SILVER: 1240, GOLD: 4860, PLATINUM: 12430, BLACK: 38900 };

/* ============================== primitives ============================== */

function Styles() {
  return (
    <style>{`
      .m3-scroll::-webkit-scrollbar{width:0;height:0}
      .m3-scroll{scrollbar-width:none;-ms-overflow-style:none}
      @keyframes m3sweep{0%{transform:translateX(-120%) skewX(-18deg)}100%{transform:translateX(320%) skewX(-18deg)}}
      @keyframes m3rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
      @keyframes m3fade{from{opacity:0}to{opacity:1}}
      @keyframes m3pop{0%{transform:scale(.86);opacity:0}60%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
      @keyframes m3pulse{0%,100%{opacity:.35}50%{opacity:1}}
      @keyframes m3sheet{from{transform:translateY(102%)}to{transform:none}}
      .m3-rise{animation:m3rise .5s cubic-bezier(.2,.7,.3,1) both}
      .m3-fade{animation:m3fade .4s ease both}
      .m3-pop{animation:m3pop .38s cubic-bezier(.2,.9,.3,1) both}
      .m3-tap{transition:transform .12s ease, background .18s ease, border-color .18s ease}
      .m3-tap:active{transform:scale(.975)}
      button:focus-visible,[tabindex]:focus-visible{outline:2px solid ${C.foil};outline-offset:2px;border-radius:8px}
      @media (prefers-reduced-motion: reduce){
        *{animation-duration:.001ms !important;transition-duration:.001ms !important}
      }
    `}</style>
  );
}

const Eyebrow = ({ children, color = C.foil, style }) => (
  <div style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".22em", textTransform: "uppercase", color, fontWeight: 600, ...style }}>
    {children}
  </div>
);

const Rule = ({ style }) => <div style={{ height: 1, background: C.line2, ...style }} />;

function Panel({ children, style, onClick, tap }) {
  return (
    <div
      onClick={onClick}
      className={tap ? "m3-tap" : ""}
      style={{
        background: `linear-gradient(180deg, ${C.ink2}, ${C.ink})`,
        border: `1px solid ${C.line2}`, borderRadius: 14, ...style,
      }}
    >{children}</div>
  );
}

function Btn({ children, onClick, kind = "gold", disabled, style, full }) {
  const k = {
    gold: { bg: `linear-gradient(180deg, ${C.foilHi}, ${C.foil})`, fg: "#191307", bd: "transparent" },
    ghost: { bg: "transparent", fg: C.bone, bd: C.line2 },
    outline: { bg: "transparent", fg: C.foilHi, bd: "rgba(201,162,39,.45)" },
    green: { bg: `linear-gradient(180deg, ${C.greenHi}, ${C.green})`, fg: "#07230A", bd: "transparent" },
  }[kind];
  return (
    <button
      onClick={onClick} disabled={disabled} className="m3-tap"
      style={{
        width: full ? "100%" : undefined, background: disabled ? C.ink3 : k.bg,
        color: disabled ? C.mute2 : k.fg, border: `1px solid ${disabled ? C.line2 : k.bd}`,
        borderRadius: 11, padding: "13px 18px", fontFamily: F.ui, fontSize: 13.5,
        fontWeight: 600, letterSpacing: ".01em", cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, ...style,
      }}
    >{children}</button>
  );
}

function Pts({ v, size = 13, color = C.foilHi, weight = 700 }) {
  return <span style={{ fontFamily: F.mono, fontSize: size, color, fontWeight: weight, letterSpacing: "-.01em" }}>{num(v)}</span>;
}

function Chip({ children, color = C.mute, bg = "rgba(237,232,221,.05)", style }) {
  return (
    <span style={{
      fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".1em", textTransform: "uppercase",
      color, background: bg, border: `1px solid ${C.line2}`, borderRadius: 5,
      padding: "3px 7px", fontWeight: 600, whiteSpace: "nowrap", ...style,
    }}>{children}</span>
  );
}

/* animated counter */
function useTick(target) {
  const [v, setV] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    const from = ref.current, to = target, t0 = performance.now(), dur = 700;
    if (from === to) return;
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      const nv = Math.round(from + (to - from) * e);
      ref.current = nv;
      setV(nv);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/* ============================ the tier card ============================
   Signature element: the physical membership card from the deck, rebuilt
   as a tiltable foil-stamped object. Material changes by tier.
   ==================================================================== */

function Emblem({ kind, color }) {
  if (kind === "crown")
    return (
      <svg width="20" height="14" viewBox="0 0 24 16" fill="none" aria-hidden>
        <path d="M2 14 L1 3 L7 7.5 L12 1 L17 7.5 L23 3 L22 14 Z" fill={color} />
      </svg>
    );
  if (kind === "star")
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill={color} />
      </svg>
    );
  return null;
}

function TierCard({ tier, name, memberId, points, persona, nextInfo, compact }) {
  const T = TIERS[tier];
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });
  const shown = useTick(points);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 9, y: (px - 0.5) * 12, gx: px * 100, gy: py * 100 });
  };
  const leave = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });

  const facets = tier === "PLATINUM"
    ? `conic-gradient(from 210deg at 30% 20%, rgba(255,255,255,.055), transparent 22%, rgba(255,255,255,.03) 40%, transparent 62%, rgba(255,255,255,.05) 78%, transparent),
       conic-gradient(from 40deg at 75% 70%, rgba(255,255,255,.045), transparent 30%, rgba(255,255,255,.025) 55%, transparent)`
    : "none";

  return (
    <div
      onPointerMove={move} onPointerLeave={leave}
      style={{ perspective: 900, padding: 1 }}
    >
      <div style={{
        position: "relative", borderRadius: 15, overflow: "hidden",
        aspectRatio: compact ? "2.4 / 1" : "1.62 / 1",
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform .18s ease-out",
        background: `
          radial-gradient(120% 90% at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,.055), transparent 55%),
          ${facets !== "none" ? facets + "," : ""}
          linear-gradient(152deg, #2B2725 0%, ${C.card} 32%, #161413 68%, #0A0908 100%)`,
        boxShadow: `0 20px 44px -18px rgba(0,0,0,.9), 0 0 0 1px rgba(255,255,255,.05) inset, 0 0 32px -14px ${T.glow}`,
      }}>
        {/* foil hairline sweeps, matching the printed card */}
        <div style={{
          position: "absolute", inset: 0, opacity: tier === "PLATINUM" ? .5 : .8,
          background: `repeating-linear-gradient(118deg, transparent 0 26px, ${T.foil}14 26px 27px, transparent 27px 54px)`,
          maskImage: "linear-gradient(115deg, black 0 22%, transparent 46%)",
          WebkitMaskImage: "linear-gradient(115deg, black 0 22%, transparent 46%)",
        }} />
        <div style={{
          position: "absolute", right: 0, bottom: 0, width: "68%", height: "150%",
          background: `linear-gradient(140deg, transparent 38%, ${T.foil}12 60%, transparent 80%)`,
        }} />
        {/* gold hairline border */}
        <div style={{ position: "absolute", inset: 6, border: `1px solid ${T.foil}1F`, borderRadius: 10, pointerEvents: "none" }} />

        <div style={{ position: "relative", height: "100%", padding: compact ? "12px 14px" : "18px 20px", display: "flex", flexDirection: "column" }}>
          {/* M3M lockup */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <div style={{ height: 15, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 3 }}>
                <Emblem kind={T.emblem} color={T.foil} />
              </div>
              <div style={{ fontFamily: F.disp, fontSize: compact ? 15 : 18, fontWeight: 700, color: T.foil, letterSpacing: ".01em", lineHeight: 1 }}>M3M</div>
              <div style={{ fontFamily: F.ui, fontSize: 5.6, letterSpacing: ".14em", color: `${T.foil}99`, marginTop: 2 }}>OUR EXPERTISE. YOUR JOY.</div>
            </div>
            <Chip color={`${T.foil}CC`} bg="rgba(0,0,0,.35)" style={{ borderColor: `${T.foil}33` }}>M3M 360</Chip>
          </div>

          <div style={{ flex: 1 }} />

          {!compact && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontFamily: F.ui, fontSize: 8.5, letterSpacing: ".2em", color: C.mute2, marginBottom: 3 }}>mPOINTS BALANCE</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                <span style={{ fontFamily: F.mono, fontSize: 30, fontWeight: 700, color: C.bone, letterSpacing: "-.03em", lineHeight: 1 }}>{num(shown)}</span>
                <span style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute }}>≈ {inr(shown)}</span>
              </div>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: F.ui, fontSize: compact ? 10.5 : 11.5, color: C.bone, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
              <div style={{ fontFamily: F.mono, fontSize: 8.5, color: C.mute2, letterSpacing: ".06em", marginTop: 2 }}>{memberId}</div>
            </div>
            <div style={{
              fontFamily: F.disp, fontSize: compact ? 15 : 21, fontWeight: 500,
              letterSpacing: compact ? ".2em" : ".26em", textTransform: "uppercase",
              color: T.foil, lineHeight: 1, textShadow: `0 0 18px ${T.glow}`, paddingRight: 2,
            }}>{T.label}</div>
          </div>
        </div>
      </div>

      {nextInfo && (
        <div style={{ marginTop: 11 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute }}>{nextInfo.label}</span>
            <span style={{ fontFamily: F.mono, fontSize: 10.5, color: C.foilHi }}>{nextInfo.right}</span>
          </div>
          <div style={{ height: 3, background: "rgba(237,232,221,.08)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${nextInfo.pct}%`, height: "100%", background: `linear-gradient(90deg, ${C.foilDim}, ${C.foilHi})`, borderRadius: 3, transition: "width .6s ease" }} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== sign in ============================== */

function Wordmark({ size = 44 }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: F.disp, fontSize: size, fontWeight: 700, color: C.bone, letterSpacing: ".02em", lineHeight: 1 }}>
        M3M <span style={{ color: C.foil }}>360</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 9, justifyContent: "center", marginTop: 9 }}>
        <div style={{ width: 24, height: 1, background: C.line }} />
        <Eyebrow color={C.mute}>Retail Loyalty</Eyebrow>
        <div style={{ width: 24, height: 1, background: C.line }} />
      </div>
    </div>
  );
}

function SignIn({ onDone }) {
  const [step, setStep] = useState(0);
  const [pk, setPk] = useState(null);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [tier, setTier] = useState(null);

  useEffect(() => { // demo OTP autofills
    if (step === 1 && phone.length === 10 && otp.length < 4) {
      const t = setTimeout(() => setOtp("4821"), 700);
      return () => clearTimeout(t);
    }
  }, [step, phone, otp]);

  const P = pk ? PERSONAS[pk] : null;
  const opts = pk ? tierOf(pk) : [];

  return (
    <div className="m3-scroll" style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "20px 22px 26px", display: "flex", flexDirection: "column" }}>
      <div className="m3-rise"><Wordmark /></div>

      {/* step rail */}
      <div style={{ display: "flex", gap: 6, margin: "26px 0 22px" }}>
        {["Segment", "Verify", "Tier"].map((s, i) => (
          <div key={s} style={{ flex: 1 }}>
            <div style={{ height: 2, background: i <= step ? C.foil : "rgba(237,232,221,.09)", borderRadius: 2, transition: "background .3s" }} />
            <div style={{ fontFamily: F.ui, fontSize: 8.5, letterSpacing: ".16em", textTransform: "uppercase", color: i <= step ? C.foilHi : C.mute2, marginTop: 6 }}>{s}</div>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div key="s0" className="m3-fade">
          <div style={{ fontFamily: F.ui, fontSize: 15, color: C.bone, fontWeight: 600, marginBottom: 4 }}>How are you joining?</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, marginBottom: 16, lineHeight: 1.5 }}>
            Four member segments. Your segment sets how you enrol and which tiers you can reach.
          </div>
          <div style={{ display: "grid", gap: 9 }}>
            {Object.values(PERSONAS).map((p, i) => {
              const Ic = p.icon, on = pk === p.key;
              return (
                <button key={p.key} onClick={() => setPk(p.key)} className="m3-tap" style={{
                  textAlign: "left", cursor: "pointer", padding: "13px 14px", borderRadius: 13,
                  background: on ? "rgba(201,162,39,.07)" : `linear-gradient(180deg, ${C.ink2}, ${C.ink})`,
                  border: `1px solid ${on ? "rgba(201,162,39,.45)" : C.line2}`,
                  display: "flex", alignItems: "center", gap: 12,
                  animation: `m3rise .45s cubic-bezier(.2,.7,.3,1) ${i * 0.05}s both`,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0, display: "grid", placeItems: "center",
                    background: on ? `linear-gradient(160deg, ${C.foil}, ${C.foilDim})` : "rgba(237,232,221,.05)",
                    border: `1px solid ${on ? "transparent" : C.line2}`,
                  }}><Ic size={17} color={on ? "#1A1305" : C.mute} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 600, color: C.bone }}>{p.label}</div>
                  </div>
                  <Chip color={p.enrolShort === "Pre-enrolled" ? C.greenHi : C.blueHi} bg="rgba(0,0,0,.3)">{p.enrolShort}</Chip>
                </button>
              );
            })}
          </div>
          <Btn full onClick={() => setStep(1)} disabled={!pk} style={{ marginTop: 18 }}>
            Continue <ChevronRight size={15} />
          </Btn>
        </div>
      )}

      {step === 1 && (
        <div key="s1" className="m3-fade">
          <div style={{ fontFamily: F.ui, fontSize: 15, color: C.bone, fontWeight: 600, marginBottom: 4 }}>Verify your number</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, marginBottom: 18, lineHeight: 1.5 }}>
            {P.enrol}. Demo only — the code fills itself.
          </div>
          <Field label="Full name" value={name} onChange={setName} placeholder="e.g. Rohan Mehta" />
          <Field label="Mobile number" prefix="+91" value={phone} maxLength={10} numeric
            onChange={setPhone} placeholder="98765 43210" style={{ marginTop: 13 }} />
          <div style={{ marginTop: 13, opacity: phone.length === 10 ? 1 : .35, transition: "opacity .3s" }}>
            <Field label="One-time code" value={otp} maxLength={4} numeric onChange={setOtp} placeholder="••••"
              mono right={otp.length === 4 ? <Check size={14} color={C.green} /> : null} />
          </div>
          <div style={{ display: "flex", gap: 9, marginTop: 20 }}>
            <Btn kind="ghost" onClick={() => setStep(0)} style={{ flex: "0 0 46px", padding: 13 }}><ArrowLeft size={15} /></Btn>
            <Btn full onClick={() => setStep(2)} disabled={!(name.trim() && phone.length === 10 && otp.length === 4)}>
              Verify and continue <ChevronRight size={15} />
            </Btn>
          </div>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className="m3-fade">
          <div style={{ fontFamily: F.ui, fontSize: 15, color: C.bone, fontWeight: 600, marginBottom: 4 }}>Pick a tier to demo</div>
          <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, marginBottom: 16, lineHeight: 1.5 }}>
            In production this is assigned automatically {P.basis}. Here you can walk each one.
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {opts.map((t, i) => {
              const on = tier === t, T = TIERS[t];
              return (
                <button key={t} onClick={() => setTier(t)} className="m3-tap" style={{
                  textAlign: "left", cursor: "pointer", padding: "12px 14px", borderRadius: 12,
                  background: on ? "rgba(201,162,39,.07)" : `linear-gradient(180deg, ${C.ink2}, ${C.ink})`,
                  border: `1px solid ${on ? "rgba(201,162,39,.45)" : C.line2}`,
                  display: "flex", alignItems: "center", gap: 12,
                  animation: `m3rise .4s cubic-bezier(.2,.7,.3,1) ${i * 0.05}s both`,
                }}>
                  <div style={{
                    width: 30, height: 20, borderRadius: 4, flexShrink: 0,
                    background: `linear-gradient(150deg, #2B2725, ${C.card} 40%, #0B0A09)`,
                    border: `1px solid ${T.foil}30`, display: "grid", placeItems: "center",
                  }}>
                    <span style={{ fontFamily: F.disp, fontSize: 7, letterSpacing: ".12em", color: T.foil }}>M3M</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: F.disp, fontSize: 14, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", color: T.foil }}>{T.label}</div>
                    <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute, marginTop: 3 }}>{P.tiers[t]}</div>
                  </div>
                  {on && <Check size={16} color={C.foilHi} />}
                </button>
              );
            })}
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 12, lineHeight: 1.6 }}>
            {pk === "CLIENT"
              ? "Walk-in shoppers self-enrol and move tier on rolling quarterly spend."
              : "Pre-enrolled segment — tier is set by M3M records, not by spend."}
          </div>
          <div style={{ display: "flex", gap: 9, marginTop: 20 }}>
            <Btn kind="ghost" onClick={() => setStep(1)} style={{ flex: "0 0 46px", padding: 13 }}><ArrowLeft size={15} /></Btn>
            <Btn full disabled={!tier} onClick={() => onDone({ persona: pk, tier, name: name.trim(), phone })}>
              Enter M3M 360 <ChevronRight size={15} />
            </Btn>
          </div>
        </div>
      )}

      <div style={{ flex: 1, minHeight: 14 }} />
    </div>
  );
}

function Field({ label, value, onChange, placeholder, prefix, maxLength, numeric, mono, right, style }) {
  return (
    <label style={{ display: "block", ...style }}>
      <div style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.mute, marginBottom: 6 }}>{label}</div>
      <div style={{
        display: "flex", alignItems: "center", gap: 8, background: C.ink2,
        border: `1px solid ${C.line2}`, borderRadius: 11, padding: "12px 13px",
      }}>
        {prefix && <span style={{ fontFamily: F.mono, fontSize: 13, color: C.mute }}>{prefix}</span>}
        <input
          value={value} placeholder={placeholder} maxLength={maxLength} inputMode={numeric ? "numeric" : "text"}
          onChange={(e) => onChange(numeric ? e.target.value.replace(/\D/g, "") : e.target.value)}
          style={{
            flex: 1, background: "transparent", border: "none", outline: "none", color: C.bone,
            fontFamily: mono || numeric ? F.mono : F.ui, fontSize: 14,
            letterSpacing: mono ? ".3em" : "normal", minWidth: 0,
          }}
        />
        {right}
      </div>
    </label>
  );
}

/* ============================ mall selection ============================ */

function MallPick({ profile, onPick, onBack }) {
  const [q, setQ] = useState("");
  const list = MALLS.filter((m) => m.n.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="m3-scroll" style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
      <div style={{ padding: "18px 20px 12px", position: "sticky", top: 0, zIndex: 5, background: `linear-gradient(180deg, ${C.ink} 78%, transparent)` }}>
        <button onClick={onBack} className="m3-tap" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: 14, display: "flex", alignItems: "center", gap: 6, color: C.mute }}>
          <ArrowLeft size={14} /><span style={{ fontFamily: F.ui, fontSize: 11.5 }}>Back</span>
        </button>
        <Eyebrow>Choose your mall</Eyebrow>
        <div style={{ fontFamily: F.disp, fontSize: 27, fontWeight: 600, color: C.bone, marginTop: 8, lineHeight: 1.12 }}>
          Where are you<br />shopping today?
        </div>
        <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.mute, marginTop: 9, lineHeight: 1.55 }}>
          Twelve operational retail centres. Points earn and burn across all of them on one balance.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.ink2, border: `1px solid ${C.line2}`, borderRadius: 11, padding: "10px 12px", marginTop: 14 }}>
          <Search size={14} color={C.mute2} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search malls"
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: C.bone, fontFamily: F.ui, fontSize: 13, minWidth: 0 }} />
        </div>
      </div>

      <div style={{ padding: "2px 20px 30px" }}>
        {list.map((m, i) => (
          <div key={m.n} style={{ animation: `m3rise .4s cubic-bezier(.2,.7,.3,1) ${Math.min(i, 9) * 0.035}s both` }}>
            {i > 0 && <div style={{ height: 1, background: C.line2 }} />}
            <button onClick={() => onPick(m)} className="m3-tap" style={{
              width: "100%", textAlign: "left", cursor: "pointer", padding: "17px 2px",
              background: "none", border: "none", display: "flex", alignItems: "center", gap: 12,
            }}>
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 14.5, color: C.bone, fontWeight: 500 }}>{m.n}</span>
              <ChevronRight size={15} color={C.mute2} />
            </button>
          </div>
        ))}
        {list.length === 0 && (
          <div style={{ textAlign: "center", padding: "34px 10px" }}>
            <div style={{ fontFamily: F.ui, fontSize: 13, color: C.bone, marginBottom: 5 }}>No mall by that name</div>
            <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.mute }}>Clear the search to see all twelve.</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== overlays ============================== */

function Sheet({ open, onClose, eyebrow, title, children, full }) {
  if (!open) return null;
  return (
    <div className="m3-fade" style={{ position: "absolute", inset: 0, zIndex: 40, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.66)", backdropFilter: "blur(3px)" }} />
      <div style={{
        position: "relative", zIndex: 1, maxHeight: full ? "94%" : "88%", background: `linear-gradient(180deg, ${C.ink2}, ${C.ink} 40%)`,
        borderTop: `1px solid ${C.line}`, borderRadius: "20px 20px 0 0", overflow: "hidden",
        animation: "m3sheet .34s cubic-bezier(.2,.8,.3,1) both", display: "flex", flexDirection: "column",
        boxShadow: "0 -20px 50px -20px rgba(0,0,0,.9)",
      }}>
        <div style={{ padding: "12px 18px 12px", display: "flex", alignItems: "flex-start", gap: 12, borderBottom: `1px solid ${C.line2}` }}>
          <div style={{ flex: 1 }}>
            <div style={{ width: 32, height: 3, borderRadius: 3, background: "rgba(237,232,221,.16)", margin: "0 auto 12px" }} />
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <div style={{ fontFamily: F.disp, fontSize: 20, fontWeight: 600, color: C.bone, marginTop: eyebrow ? 5 : 0 }}>{title}</div>
          </div>
          <button onClick={onClose} className="m3-tap" style={{ background: "rgba(237,232,221,.06)", border: `1px solid ${C.line2}`, borderRadius: 9, width: 30, height: 30, display: "grid", placeItems: "center", cursor: "pointer", marginTop: 12 }}>
            <X size={14} color={C.mute} />
          </button>
        </div>
        <div className="m3-scroll" style={{ overflowY: "auto", padding: "16px 18px 26px" }}>{children}</div>
      </div>
    </div>
  );
}

function Toast({ t }) {
  if (!t) return null;
  const good = t.kind !== "bad";
  return (
    <div className="m3-pop" style={{
      position: "absolute", left: 16, right: 16, bottom: 104, zIndex: 60,
      background: `linear-gradient(180deg, ${C.ink3}, ${C.ink2})`,
      border: `1px solid ${good ? "rgba(80,184,72,.35)" : "rgba(201,162,39,.35)"}`,
      borderRadius: 13, padding: "12px 14px", display: "flex", alignItems: "center", gap: 11,
      boxShadow: "0 16px 40px -16px rgba(0,0,0,.9)",
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, display: "grid", placeItems: "center", background: good ? "rgba(80,184,72,.14)" : "rgba(201,162,39,.14)", flexShrink: 0 }}>
        {good ? <Check size={14} color={C.greenHi} /> : <Info size={14} color={C.foilHi} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.bone, fontWeight: 600 }}>{t.title}</div>
        {t.sub && <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute, marginTop: 2 }}>{t.sub}</div>}
      </div>
      {t.pts != null && <Pts v={t.pts} size={14} color={good ? C.greenHi : C.foilHi} />}
    </div>
  );
}

/* ============================== home ============================== */

const SectionHead = ({ eyebrow, title, action, onAction }) => (
  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 11 }}>
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <div style={{ fontFamily: F.disp, fontSize: 17, fontWeight: 600, color: C.bone, marginTop: 4 }}>{title}</div>
    </div>
    {action && (
      <button onClick={onAction} className="m3-tap" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 3, color: C.foilHi, fontFamily: F.ui, fontSize: 11, fontWeight: 600 }}>
        {action} <ChevronRight size={13} />
      </button>
    )}
  </div>
);

function Ring({ pct, size = 62, stroke = 4 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(237,232,221,.09)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.foil} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} style={{ transition: "stroke-dashoffset .8s ease" }} />
    </svg>
  );
}

function HomeTab({ s, act, go }) {
  const P = PERSONAS[s.persona];
  const nextT = TIER_ORDER[rank(s.tier) + 1];
  const clientNext = s.persona === "CLIENT" && nextT
    ? { need: [0, 25000, 75000, 200000][rank(nextT)], label: `${inr(Math.max(0, [0, 25000, 75000, 200000][rank(nextT)] - s.qtrSpend))} more to ${TIERS[nextT].label}` }
    : null;
  const nextInfo = clientNext
    ? { label: clientNext.label, right: `${inr(s.qtrSpend)} / ${inr(clientNext.need)}`, pct: Math.min(100, (s.qtrSpend / clientNext.need) * 100) }
    : s.persona === "CLIENT"
      ? { label: "Top tier reached this quarter", right: `${inr(s.qtrSpend)} / qtr`, pct: 100 }
      : null;

  const camp = Math.min(100, Math.round((s.campaign / 7500) * 100));
  const quick = [
    { ic: ScanLine, l: "Scan bill", go: () => act.open("scan") },
    { ic: MapPin, l: s.checkedIn ? "Checked in" : "Check in", go: () => act.checkIn(), done: s.checkedIn },
    { ic: Users, l: "Refer", go: () => act.open("refer") },
    { ic: Car, l: "Parking", go: () => go("rewards") },
  ];

  return (
    <div style={{ padding: "4px 18px 18px", display: "grid", gap: 24 }}>
      <div className="m3-rise">
        <TierCard tier={s.tier} name={s.name} memberId={s.memberId} points={s.points} persona={s.persona} nextInfo={nextInfo} />
        {!nextInfo && (
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 7 }}>
            <Info size={12} color={C.mute2} />
            <span style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute }}>
              Tier set from M3M records — {P.tiers[s.tier]}
            </span>
          </div>
        )}
      </div>

      {/* quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
        {quick.map((q) => (
          <button key={q.l} onClick={q.go} className="m3-tap" style={{
            cursor: "pointer", background: `linear-gradient(180deg, ${C.ink2}, ${C.ink})`,
            border: `1px solid ${q.done ? "rgba(80,184,72,.35)" : C.line2}`, borderRadius: 12,
            padding: "12px 4px 10px", display: "grid", justifyItems: "center", gap: 7,
          }}>
            <q.ic size={16} color={q.done ? C.greenHi : C.foil} />
            <span style={{ fontFamily: F.ui, fontSize: 9.5, color: q.done ? C.greenHi : C.mute, fontWeight: 500 }}>{q.l}</span>
          </button>
        ))}
      </div>

      {/* live campaign */}
      <div>
        <SectionHead eyebrow="Campaign engine" title="Live at this mall" />
        <Panel style={{ padding: 15, borderColor: "rgba(201,162,39,.28)", background: "linear-gradient(140deg, rgba(201,162,39,.09), rgba(20,20,22,.6) 55%)" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <Ring pct={camp} />
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                <span style={{ fontFamily: F.mono, fontSize: 12, fontWeight: 700, color: C.foilHi }}>{camp}%</span>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Chip color={C.foilHi} bg="rgba(201,162,39,.1)">Shop &amp; win</Chip>
              <div style={{ fontFamily: F.ui, fontSize: 13.5, fontWeight: 600, color: C.bone, marginTop: 7, lineHeight: 1.35 }}>
                Weekend Fun Prize Challenge
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute, marginTop: 4 }}>
                Spend {inr(7500)} this weekend for 1,000 bonus points
              </div>
              <div style={{ fontFamily: F.mono, fontSize: 10, color: C.mute2, marginTop: 6 }}>
                {inr(s.campaign)} / {inr(7500)} · ends Sunday
              </div>
            </div>
          </div>
          <Rule style={{ margin: "13px 0 11px" }} />
          <button onClick={() => act.open("scan")} className="m3-tap" style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "space-between", color: C.foilHi }}>
            <span style={{ fontFamily: F.ui, fontSize: 11.5, fontWeight: 600 }}>Scan a bill to move the bar</span>
            <ArrowUpRight size={14} />
          </button>
        </Panel>
      </div>

      {/* offers */}
      <div>
        <SectionHead eyebrow="Member offers" title={`Today at ${s.mall.short}`} />
        <div style={{ display: "grid", gap: 8 }}>
          {OFFERS.map((o) => {
            const tone = { gold: C.foilHi, blue: C.blueHi, green: C.greenHi }[o.tone];
            return (
              <div key={o.id} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 13,
                border: `1px solid ${C.line2}`, background: `linear-gradient(115deg, ${tone}12, ${C.ink2} 44%, ${C.ink})`,
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 11, flexShrink: 0, display: "grid", placeItems: "center",
                  background: `linear-gradient(150deg, ${tone}26, rgba(0,0,0,.45))`, border: `1px solid ${tone}33`,
                }}>
                  <span style={{ fontFamily: F.mono, fontSize: 8.5, letterSpacing: ".06em", color: tone, fontWeight: 700 }}>{o.tag}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: F.ui, fontSize: 11, color: tone, fontWeight: 600 }}>{o.brand}</span>
                    <span style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2 }}>· {o.cat}</span>
                  </div>
                  <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.bone, fontWeight: 600, marginTop: 3, lineHeight: 1.3 }}>{o.head}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute, marginTop: 3 }}>{o.sub}</div>
                </div>
                <button onClick={() => act.toast({ title: "Offer saved to inbox", sub: o.brand })} className="m3-tap" style={{
                  flexShrink: 0, background: "rgba(237,232,221,.05)", border: `1px solid ${C.line2}`, borderRadius: 9,
                  padding: "7px 11px", cursor: "pointer", color: tone, fontFamily: F.ui, fontSize: 10.5, fontWeight: 600,
                }}>Save</button>
              </div>
            );
          })}
        </div>
      </div>

      {/* earn strip */}
      <div>
        <SectionHead eyebrow="Earn mechanism" title="How you earn here" action="Full table" onAction={() => act.open("earn")} />
        <Panel style={{ padding: 4 }}>
          {EARN.slice(0, 4).map((e, i) => (
            <div key={e.t}>
              {i > 0 && <Rule style={{ margin: "0 12px" }} />}
              <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 12px" }}>
                <e.icon size={15} color={EARN_GROUPS[e.g].color} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 12, color: C.bone, fontWeight: 500 }}>{e.t}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 2 }}>{e.s}</div>
                </div>
                <span style={{ fontFamily: F.mono, fontSize: 12, color: C.foilHi, fontWeight: 700, whiteSpace: "nowrap" }}>{e.v[s.tier]}</span>
              </div>
            </div>
          ))}
        </Panel>
        <div style={{ fontFamily: F.mono, fontSize: 9.5, color: C.mute2, marginTop: 8, textAlign: "right" }}>1 mPoint = ₹1</div>
      </div>

      {/* privileges */}
      <div>
        <SectionHead eyebrow="Your tier" title={`${TIERS[s.tier].label} privileges`} action="Redeem" onAction={() => go("rewards")} />
        <div style={{ display: "grid", gap: 7 }}>
          {BURN.filter((b) => b.tiers.includes(s.tier)).slice(0, 4).map((b) => (
            <div key={b.id} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", background: C.ink2, border: `1px solid ${C.line2}`, borderRadius: 11 }}>
              <b.icon size={14} color={C.foil} style={{ flexShrink: 0 }} />
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 11.5, color: C.bone }}>{b.t}</span>
              <span style={{ fontFamily: F.mono, fontSize: 10.5, color: b.free?.includes(s.tier) ? C.greenHi : C.mute }}>
                {b.free?.includes(s.tier) ? "Free" : b.open ? b.costLabel : `${b.cost} pts`}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* feed teaser */}
      <div>
        <SectionHead eyebrow="Brand feed" title="From the stores" action="Open feed" onAction={() => go("feed")} />
        <div style={{ display: "grid", gap: 8 }}>
          {FEED.slice(0, 2).map((f) => (
            <button key={f.id} onClick={() => go("feed")} className="m3-tap" style={{
              textAlign: "left", cursor: "pointer", display: "flex", gap: 12, padding: 11, borderRadius: 12,
              background: C.ink2, border: `1px solid ${C.line2}`,
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 9, flexShrink: 0, background: `linear-gradient(150deg, ${f.tone}, ${C.ink3})`, display: "grid", placeItems: "center" }}>
                <span style={{ fontFamily: F.disp, fontSize: 15, color: C.bone }}>{f.brand[0]}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: F.ui, fontSize: 11, color: C.foilHi, fontWeight: 600 }}>{f.brand}</div>
                <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.bone, marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.head}</div>
                <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 4 }}>{f.tag} · {f.when}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================== scan a bill ============================== */

function ScanSheet({ s, act, onClose }) {
  const [cat, setCat] = useState(null);
  const [amt, setAmt] = useState("");
  const [done, setDone] = useState(null);

  const rate = useMemo(() => {
    if (!cat || !amt) return null;
    const a = Number(amt);
    const R = SPEND_RATES[cat];
    if (cat === "lux") {
      if (a < 10000) return { r: 0, pts: 0, note: "High-value earn starts at ₹10,000" };
      const r = a >= 50000 ? R.r2[s.tier] : R.r[s.tier];
      return { r, pts: Math.round(a * r), note: a >= 50000 ? "Above ₹50,000 band" : "₹10,000–₹50,000 band" };
    }
    const r = R.r[s.tier];
    return { r, pts: Math.round(a * r), note: `${TIERS[s.tier].label} rate` };
  }, [cat, amt, s.tier]);

  const key = (k) => {
    if (k === "del") return setAmt((v) => v.slice(0, -1));
    if (k === "clr") return setAmt("");
    setAmt((v) => (v.length > 6 ? v : (v === "0" ? "" : v) + k));
  };

  if (done) {
    return (
      <div style={{ padding: "26px 4px 8px", textAlign: "center" }}>
        <div className="m3-pop" style={{
          width: 66, height: 66, borderRadius: "50%", margin: "0 auto 18px", display: "grid", placeItems: "center",
          background: "radial-gradient(circle, rgba(80,184,72,.18), transparent 70%)", border: "1px solid rgba(80,184,72,.4)",
        }}><Check size={26} color={C.greenHi} /></div>
        <div style={{ fontFamily: F.disp, fontSize: 25, color: C.bone, fontWeight: 600 }}>+{num(done.pts)} mPoints</div>
        <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, marginTop: 7 }}>
          {SPEND_RATES[done.cat].label} · {inr(done.amt)} at {(done.r * 100).toFixed(done.r * 100 % 1 ? 2 : 0)}%
        </div>
        <Panel style={{ padding: 13, marginTop: 20, textAlign: "left" }}>
          {[["Bill value", inr(done.amt)], ["Earn rate", `${(done.r * 100).toFixed(done.r * 100 % 1 ? 2 : 0)}% · ${TIERS[s.tier].label}`], ["Points credited", `${num(done.pts)} pts`], ["New balance", `${num(s.points)} pts`]].map(([k, v], i) => (
            <div key={k}>
              {i > 0 && <Rule style={{ margin: "9px 0" }} />}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: F.ui, fontSize: 11.5, color: C.mute }}>{k}</span>
                <span style={{ fontFamily: F.mono, fontSize: 11.5, color: i === 3 ? C.foilHi : C.bone, fontWeight: i === 3 ? 700 : 400 }}>{v}</span>
              </div>
            </div>
          ))}
        </Panel>
        <Btn full style={{ marginTop: 16 }} onClick={onClose}>Done</Btn>
      </div>
    );
  }

  return (
    <div>
      <div style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.mute, marginBottom: 9 }}>Spend category</div>
      <div style={{ display: "grid", gap: 7 }}>
        {Object.entries(SPEND_RATES).map(([k, v]) => {
          const on = cat === k;
          const shown = k === "lux" ? `${(v.r[s.tier] * 100).toFixed(1)}% / ${(v.r2[s.tier] * 100).toFixed(2)}%` : `${(v.r[s.tier] * 100).toFixed(0)}%`;
          return (
            <button key={k} onClick={() => setCat(k)} className="m3-tap" style={{
              cursor: "pointer", display: "flex", alignItems: "center", gap: 11, padding: "11px 13px", borderRadius: 11,
              background: on ? "rgba(201,162,39,.08)" : C.ink2, border: `1px solid ${on ? "rgba(201,162,39,.45)" : C.line2}`,
            }}>
              <v.icon size={15} color={on ? C.foilHi : C.mute} />
              <span style={{ flex: 1, textAlign: "left", fontFamily: F.ui, fontSize: 12.5, color: C.bone }}>{v.label}</span>
              <span style={{ fontFamily: F.mono, fontSize: 12, color: on ? C.foilHi : C.mute, fontWeight: 700 }}>{shown}</span>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 20, opacity: cat ? 1 : .3, pointerEvents: cat ? "auto" : "none", transition: "opacity .25s" }}>
        <div style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.mute, marginBottom: 9 }}>Bill value</div>
        <div style={{ textAlign: "center", padding: "14px 0 10px", background: C.ink2, border: `1px solid ${C.line2}`, borderRadius: 13 }}>
          <div style={{ fontFamily: F.mono, fontSize: 32, fontWeight: 700, color: amt ? C.bone : C.mute2, letterSpacing: "-.02em" }}>
            ₹{amt ? num(amt) : "0"}
          </div>
          {rate && <div style={{ fontFamily: F.ui, fontSize: 11, color: rate.pts ? C.greenHi : C.mute2, marginTop: 7 }}>
            {rate.pts ? `Earns ${num(rate.pts)} mPoints · ${rate.note}` : rate.note}
          </div>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginTop: 12 }}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clr", "0", "del"].map((k) => (
            <button key={k} onClick={() => key(k)} className="m3-tap" style={{
              cursor: "pointer", padding: "13px 0", borderRadius: 11, background: C.ink2, border: `1px solid ${C.line2}`,
              fontFamily: F.mono, fontSize: 16, color: k === "clr" || k === "del" ? C.mute : C.bone, display: "grid", placeItems: "center",
            }}>{k === "del" ? <ChevronLeft size={16} /> : k === "clr" ? <span style={{ fontFamily: F.ui, fontSize: 11, letterSpacing: ".1em" }}>CLR</span> : k}</button>
          ))}
        </div>

        <Btn full style={{ marginTop: 14 }} disabled={!rate || !rate.pts}
          onClick={() => { act.credit(rate.pts, `${SPEND_RATES[cat].label} · ${inr(amt)}`, Number(amt)); setDone({ pts: rate.pts, amt: Number(amt), r: rate.r, cat }); }}>
          <Zap size={14} /> Add {rate?.pts ? num(rate.pts) : 0} points
        </Btn>
        <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 10, textAlign: "center", lineHeight: 1.6 }}>
          In production this reads the POS feed or a scanned bill. {s.mall.pos ? `${s.mall.short} is POS integrated.` : `${s.mall.short} is POS pending — bills go through manual scan.`}
        </div>
      </div>
    </div>
  );
}

/* ============================== earn table ============================== */

function EarnSheet({ tier }) {
  return (
    <div>
      {Object.entries(EARN_GROUPS).map(([g, G]) => (
        <div key={g} style={{ marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 9 }}>
            <div style={{ width: 5, height: 5, borderRadius: 5, background: G.color }} />
            <Eyebrow color={G.color}>{G.label}</Eyebrow>
          </div>
          <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute2, marginBottom: 10 }}>{G.note}</div>
          <div style={{ display: "grid", gap: 8 }}>
            {EARN.filter((e) => e.g === g).map((e) => (
              <Panel key={e.t} style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 11 }}>
                  <e.icon size={15} color={G.color} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.bone, fontWeight: 600 }}>{e.t}</div>
                    <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 3 }}>{e.s}</div>
                  </div>
                  <span style={{ fontFamily: F.mono, fontSize: 13, color: C.foilHi, fontWeight: 700, whiteSpace: "nowrap" }}>{e.v[tier]}</span>
                </div>
                <Rule style={{ margin: "10px 0 9px" }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 4 }}>
                  {TIER_ORDER.map((t) => (
                    <div key={t} style={{
                      textAlign: "center", padding: "5px 2px", borderRadius: 7,
                      background: t === tier ? "rgba(201,162,39,.1)" : "transparent",
                      border: `1px solid ${t === tier ? "rgba(201,162,39,.3)" : "transparent"}`,
                    }}>
                      <div style={{ fontFamily: F.ui, fontSize: 7.5, letterSpacing: ".12em", color: t === tier ? C.foilHi : C.mute2 }}>{TIERS[t].label.toUpperCase()}</div>
                      <div style={{ fontFamily: F.mono, fontSize: 10, color: t === tier ? C.bone : C.mute, marginTop: 3 }}>{e.v[t]}</div>
                    </div>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      ))}
      <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, lineHeight: 1.7, borderTop: `1px solid ${C.line2}`, paddingTop: 12 }}>
        Design intent: early on, footfall matters more than basket size — non-transactional earn makes the visit itself rewarding.
        <br />1 mPoint = ₹1 on redemption.
      </div>
    </div>
  );
}

/* ============================== rewards / burn ============================== */

function RewardsTab({ s, act }) {
  const [sel, setSel] = useState(null);
  const eligible = BURN.filter((b) => b.tiers.includes(s.tier));
  const locked = BURN.filter((b) => !b.tiers.includes(s.tier));
  const needTier = (b) => TIERS[b.tiers[0]].label;

  const Row = ({ b, off }) => {
    const free = b.free?.includes(s.tier);
    const can = !off && (b.open || free || s.points >= b.cost);
    return (
      <button key={b.id} disabled={off} onClick={() => !off && setSel(b)} className={off ? "" : "m3-tap"} style={{
        textAlign: "left", width: "100%", cursor: off ? "default" : "pointer", padding: 13, borderRadius: 13,
        background: off ? "rgba(20,20,22,.5)" : `linear-gradient(180deg, ${C.ink2}, ${C.ink})`,
        border: `1px solid ${C.line2}`, opacity: off ? .45 : 1, display: "flex", gap: 12, alignItems: "flex-start",
      }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, display: "grid", placeItems: "center", background: "rgba(237,232,221,.05)", border: `1px solid ${C.line2}` }}>
          {off ? <Lock size={14} color={C.mute2} /> : <b.icon size={15} color={C.foil} />}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: F.ui, fontSize: 12.5, color: C.bone, fontWeight: 600 }}>{b.t}</div>
          <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 3, lineHeight: 1.45 }}>{b.note}</div>
          <div style={{ display: "flex", gap: 7, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".1em", textTransform: "uppercase", color: C.mute2, fontWeight: 600 }}>{b.ch}</span>
            {off && <Chip color={C.foilHi} bg="rgba(201,162,39,.08)">{needTier(b)} and above</Chip>}
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontFamily: F.mono, fontSize: 12, fontWeight: 700, color: free ? C.greenHi : off ? C.mute2 : can ? C.foilHi : C.mute2, whiteSpace: "nowrap" }}>
            {free ? "Free" : b.open ? b.costLabel : `${b.cost} pts`}
          </div>
          {!off && !b.open && !free && s.points < b.cost && (
            <div style={{ fontFamily: F.ui, fontSize: 9, color: C.mute2, marginTop: 3 }}>{num(b.cost - s.points)} short</div>
          )}
        </div>
      </button>
    );
  };

  return (
    <div style={{ padding: "4px 18px 18px" }}>
      <Panel style={{ padding: 14, background: `linear-gradient(140deg, rgba(201,162,39,.08), ${C.ink2} 60%)`, borderColor: "rgba(201,162,39,.22)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <Eyebrow>Balance</Eyebrow>
            <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginTop: 6 }}>
              <span style={{ fontFamily: F.mono, fontSize: 26, fontWeight: 700, color: C.bone }}>{num(s.points)}</span>
              <span style={{ fontFamily: F.ui, fontSize: 11, color: C.mute }}>mPoints ≈ {inr(s.points)}</span>
            </div>
          </div>
          <Wallet size={22} color={C.foil} />
        </div>
      </Panel>

      <div style={{ marginTop: 22 }}>
        <SectionHead eyebrow="Burn mechanisms" title="Open to you" />
        <div style={{ display: "grid", gap: 8 }}>{eligible.map((b) => <Row key={b.id} b={b} />)}</div>
      </div>

      {locked.length > 0 && (
        <div style={{ marginTop: 22 }}>
          <SectionHead eyebrow="Locked" title="Higher tiers unlock" />
          <div style={{ display: "grid", gap: 8 }}>{locked.map((b) => <Row key={b.id} b={b} off />)}</div>
        </div>
      )}

      <Sheet open={!!sel} onClose={() => setSel(null)} eyebrow="Confirm redemption" title={sel?.t || ""}>
        {sel && <RedeemBody b={sel} s={s} act={act} onClose={() => setSel(null)} />}
      </Sheet>
    </div>
  );
}

function RedeemBody({ b, s, act, onClose }) {
  const free = b.free?.includes(s.tier);
  const [amt, setAmt] = useState(500);
  const cost = b.open ? amt : free ? 0 : b.cost;
  const ok = s.points >= cost;
  return (
    <div>
      <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, lineHeight: 1.6, marginBottom: 16 }}>{b.note}</div>

      {b.open && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: F.ui, fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: C.mute, marginBottom: 9 }}>Points to burn</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.ink2, border: `1px solid ${C.line2}`, borderRadius: 12, padding: "10px 12px" }}>
            <button onClick={() => setAmt((v) => Math.max(100, v - 100))} className="m3-tap" style={{ background: "rgba(237,232,221,.06)", border: `1px solid ${C.line2}`, borderRadius: 8, width: 30, height: 30, display: "grid", placeItems: "center", cursor: "pointer" }}><Minus size={13} color={C.bone} /></button>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontFamily: F.mono, fontSize: 21, fontWeight: 700, color: C.bone }}>{num(amt)}</div>
              <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute, marginTop: 2 }}>worth {inr(amt)} off the bill</div>
            </div>
            <button onClick={() => setAmt((v) => Math.min(s.points, v + 100))} className="m3-tap" style={{ background: "rgba(237,232,221,.06)", border: `1px solid ${C.line2}`, borderRadius: 8, width: 30, height: 30, display: "grid", placeItems: "center", cursor: "pointer" }}><Plus size={13} color={C.bone} /></button>
          </div>
        </div>
      )}

      <Panel style={{ padding: 13 }}>
        {[["Delivery", b.ch], ["Eligible tiers", b.tiers.map((t) => TIERS[t].label).join(", ")], ["Cost", free ? "Complimentary at your tier" : `${num(cost)} pts`], ["Balance after", `${num(Math.max(0, s.points - cost))} pts`]].map(([k, v], i) => (
          <div key={k}>
            {i > 0 && <Rule style={{ margin: "9px 0" }} />}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
              <span style={{ fontFamily: F.ui, fontSize: 11.5, color: C.mute, flexShrink: 0 }}>{k}</span>
              <span style={{ fontFamily: F.ui, fontSize: 11.5, color: C.bone, textAlign: "right" }}>{v}</span>
            </div>
          </div>
        ))}
      </Panel>

      <Btn full kind="gold" style={{ marginTop: 16 }} disabled={!ok}
        onClick={() => { act.burn(cost, b.t); onClose(); }}>
        {free ? "Claim complimentary" : ok ? `Redeem ${num(cost)} points` : `${num(cost - s.points)} points short`}
      </Btn>
      {!b.open && !free && (
        <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 10, textAlign: "center" }}>
          A voucher lands in your inbox and on WhatsApp straight away.
        </div>
      )}
    </div>
  );
}

/* ============================== gamification ============================== */

function Wheel({ s, act }) {
  const [ang, setAng] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [used, setUsed] = useState(false);
  const seg = 360 / WHEEL.length;

  const spin = () => {
    if (spinning || used) return;
    setSpinning(true);
    const idx = Math.floor(Math.random() * WHEEL.length);
    const target = 360 * 5 + (360 - idx * seg - seg / 2);
    setAng(target);
    setTimeout(() => {
      setSpinning(false); setUsed(true);
      act.credit(WHEEL[idx].pts, "Spin the wheel", 0, "Wheel landed on " + WHEEL[idx].label);
    }, 3400);
  };

  return (
    <Panel style={{ padding: 16 }}>
      <Eyebrow>Spin the wheel</Eyebrow>
      <div style={{ fontFamily: F.disp, fontSize: 17, color: C.bone, fontWeight: 600, marginTop: 5 }}>One free spin a day</div>
      <div style={{ position: "relative", width: 196, height: 196, margin: "18px auto 8px" }}>
        <div style={{ position: "absolute", top: -3, left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
          <svg width="16" height="14" viewBox="0 0 16 14"><path d="M8 14 L0 0 L16 0 Z" fill={C.foilHi} /></svg>
        </div>
        <svg width="196" height="196" viewBox="0 0 200 200" style={{ transform: `rotate(${ang}deg)`, transition: spinning ? "transform 3.3s cubic-bezier(.16,.85,.2,1)" : "none", filter: "drop-shadow(0 10px 22px rgba(0,0,0,.6))" }}>
          {WHEEL.map((w, i) => {
            const a0 = (i * seg - 90) * Math.PI / 180, a1 = ((i + 1) * seg - 90) * Math.PI / 180;
            const x0 = 100 + 95 * Math.cos(a0), y0 = 100 + 95 * Math.sin(a0);
            const x1 = 100 + 95 * Math.cos(a1), y1 = 100 + 95 * Math.sin(a1);
            const mid = ((i + 0.5) * seg - 90) * Math.PI / 180;
            return (
              <g key={i}>
                <path d={`M100 100 L${x0} ${y0} A95 95 0 0 1 ${x1} ${y1} Z`}
                  fill={i % 2 ? "#1A1815" : "#272220"} stroke={`${C.foil}44`} strokeWidth="1" />
                <text x={100 + 66 * Math.cos(mid)} y={100 + 66 * Math.sin(mid)} textAnchor="middle" dominantBaseline="central"
                  fill={w.pts >= 100 ? C.foilHi : C.bone} fontSize="15" fontFamily={F.mono} fontWeight="700"
                  transform={`rotate(${(i + 0.5) * seg} ${100 + 66 * Math.cos(mid)} ${100 + 66 * Math.sin(mid)})`}>{w.label}</text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="95" fill="none" stroke={C.foil} strokeWidth="2" opacity=".5" />
          <circle cx="100" cy="100" r="20" fill="#0E0D0C" stroke={C.foil} strokeWidth="1.5" />
          <text x="100" y="100" textAnchor="middle" dominantBaseline="central" fill={C.foil} fontSize="9" fontFamily={F.disp} letterSpacing="1">M3M</text>
        </svg>
      </div>
      <Btn full kind={used ? "ghost" : "gold"} disabled={spinning || used} onClick={spin}>
        {used ? "Come back tomorrow" : spinning ? "Spinning…" : <><RotateCw size={14} /> Spin</>}
      </Btn>
    </Panel>
  );
}

function Scratch({ s, act }) {
  const [tiles, setTiles] = useState(() => Array(48).fill(false));
  const [claimed, setClaimed] = useState(false);
  const prize = 150;
  const cleared = tiles.filter(Boolean).length / tiles.length;
  const rub = (i) => setTiles((t) => (t[i] ? t : t.map((v, j) => (j === i ? true : v))));

  return (
    <Panel style={{ padding: 16 }}>
      <Eyebrow>Scratch card</Eyebrow>
      <div style={{ fontFamily: F.disp, fontSize: 17, color: C.bone, fontWeight: 600, marginTop: 5 }}>Earned on today's visit</div>
      <div style={{ position: "relative", height: 128, borderRadius: 13, overflow: "hidden", marginTop: 14, background: "radial-gradient(circle at 50% 45%, rgba(201,162,39,.14), #100F0E)", border: `1px solid ${C.line2}` }}>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
          <div>
            <div style={{ fontFamily: F.mono, fontSize: 30, fontWeight: 700, color: C.foilHi }}>+{prize}</div>
            <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute, marginTop: 4 }}>mPoints</div>
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(8,1fr)", gridTemplateRows: "repeat(6,1fr)" }}>
          {tiles.map((gone, i) => (
            <div key={i} onPointerEnter={() => rub(i)} onPointerDown={() => rub(i)}
              style={{
                background: gone ? "transparent" : `linear-gradient(${(i * 37) % 360}deg, ${C.foil}, ${C.foilDim} 60%, #6B5514)`,
                opacity: gone ? 0 : 1, transition: "opacity .2s", cursor: "pointer",
                boxShadow: gone ? "none" : "inset 0 0 0 .5px rgba(0,0,0,.25)",
              }} />
          ))}
        </div>
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 9, textAlign: "center" }}>
        {claimed ? "Credited to your balance" : cleared > .55 ? "Nearly there" : "Drag across the foil to scratch"}
      </div>
      <Btn full style={{ marginTop: 12 }} disabled={cleared < .55 || claimed}
        onClick={() => { setClaimed(true); act.credit(prize, "Scratch card"); }}>
        {claimed ? "Claimed" : `Claim ${prize} points`}
      </Btn>
    </Panel>
  );
}

function Quiz({ s, act }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const [end, setEnd] = useState(false);
  const q = QUIZ[i];

  const next = () => {
    const right = pick === q.c;
    const sc = score + (right ? 1 : 0);
    if (i + 1 < QUIZ.length) { setScore(sc); setI(i + 1); setPick(null); }
    else { setScore(sc); setEnd(true); act.credit(sc * 20, `Mall quiz · ${sc}/${QUIZ.length} correct`); }
  };

  if (end) return (
    <Panel style={{ padding: 20, textAlign: "center" }}>
      <Trophy size={26} color={C.foilHi} />
      <div style={{ fontFamily: F.disp, fontSize: 20, color: C.bone, fontWeight: 600, marginTop: 10 }}>{score} of {QUIZ.length} right</div>
      <div style={{ fontFamily: F.ui, fontSize: 12, color: C.mute, marginTop: 6 }}>{score * 20} mPoints credited</div>
      <Btn kind="ghost" style={{ marginTop: 16 }} full onClick={() => { setI(0); setPick(null); setScore(0); setEnd(false); }}>Play again</Btn>
    </Panel>
  );

  return (
    <Panel style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Eyebrow>Mall quiz</Eyebrow>
        <span style={{ fontFamily: F.mono, fontSize: 10.5, color: C.mute }}>{i + 1} / {QUIZ.length}</span>
      </div>
      <div style={{ height: 2, background: "rgba(237,232,221,.08)", borderRadius: 2, margin: "10px 0 14px" }}>
        <div style={{ width: `${((i + (pick != null ? 1 : 0)) / QUIZ.length) * 100}%`, height: "100%", background: C.foil, borderRadius: 2, transition: "width .3s" }} />
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 13.5, color: C.bone, fontWeight: 600, lineHeight: 1.4, marginBottom: 13 }}>{q.q}</div>
      <div style={{ display: "grid", gap: 7 }}>
        {q.a.map((a, j) => {
          const chosen = pick === j, right = pick != null && j === q.c, wrong = chosen && j !== q.c;
          return (
            <button key={a} disabled={pick != null} onClick={() => setPick(j)} className="m3-tap" style={{
              textAlign: "left", cursor: pick != null ? "default" : "pointer", padding: "11px 13px", borderRadius: 11,
              background: right ? "rgba(80,184,72,.1)" : wrong ? "rgba(201,162,39,.08)" : C.ink2,
              border: `1px solid ${right ? "rgba(80,184,72,.5)" : wrong ? "rgba(201,162,39,.4)" : C.line2}`,
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ flex: 1, fontFamily: F.ui, fontSize: 12.5, color: C.bone }}>{a}</span>
              {right && <Check size={14} color={C.greenHi} />}
              {wrong && <X size={14} color={C.foilHi} />}
            </button>
          );
        })}
      </div>
      <Btn full style={{ marginTop: 14 }} disabled={pick == null} onClick={next}>
        {i + 1 === QUIZ.length ? "Finish" : "Next question"} <ChevronRight size={14} />
      </Btn>
    </Panel>
  );
}

function SurveyCard({ s, act }) {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const pts = EARN[4].v[s.tier];
  if (done) return (
    <Panel style={{ padding: 18, textAlign: "center" }}>
      <MessageSquare size={22} color={C.greenHi} />
      <div style={{ fontFamily: F.ui, fontSize: 13, color: C.bone, fontWeight: 600, marginTop: 10 }}>Thanks — that goes to the mall team</div>
      <div style={{ fontFamily: F.ui, fontSize: 11, color: C.mute, marginTop: 5 }}>{pts} credited for the survey</div>
    </Panel>
  );
  const q = SURVEY[i];
  return (
    <Panel style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Eyebrow>Survey · {pts}</Eyebrow>
        <span style={{ fontFamily: F.mono, fontSize: 10.5, color: C.mute }}>{i + 1} / {SURVEY.length}</span>
      </div>
      <div style={{ fontFamily: F.ui, fontSize: 13, color: C.bone, fontWeight: 600, lineHeight: 1.4, margin: "12px 0 12px" }}>{q.q}</div>
      <div style={{ display: "grid", gap: 7 }}>
        {q.a.map((a) => (
          <button key={a} className="m3-tap" onClick={() => {
            if (i + 1 < SURVEY.length) setI(i + 1);
            else { setDone(true); act.credit(parseInt(pts), "Visit survey"); }
          }} style={{
            textAlign: "left", cursor: "pointer", padding: "10px 13px", borderRadius: 10,
            background: C.ink2, border: `1px solid ${C.line2}`, fontFamily: F.ui, fontSize: 12.5, color: C.bone,
          }}>{a}</button>
        ))}
      </div>
    </Panel>
  );
}

function PlayTab({ s, act }) {
  const [g, setG] = useState("wheel");
  const games = [["wheel", "Wheel", Dices], ["scratch", "Scratch", Ticket], ["quiz", "Quiz", Trophy], ["survey", "Survey", MessageSquare]];
  return (
    <div style={{ padding: "4px 18px 18px" }}>
      <SectionHead eyebrow="Gamification" title="Play to earn" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 7, marginBottom: 16 }}>
        {games.map(([k, l, Ic]) => (
          <button key={k} onClick={() => setG(k)} className="m3-tap" style={{
            cursor: "pointer", padding: "8px 4px", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            background: g === k ? "rgba(201,162,39,.1)" : C.ink2,
            border: `1px solid ${g === k ? "rgba(201,162,39,.42)" : C.line2}`,
          }}>
            <Ic size={13} color={g === k ? C.foilHi : C.mute} />
            <span style={{ fontFamily: F.ui, fontSize: 11.5, color: g === k ? C.bone : C.mute, fontWeight: 600 }}>{l}</span>
          </button>
        ))}
      </div>
      <div key={g} className="m3-fade">
        {g === "wheel" && <Wheel s={s} act={act} />}
        {g === "scratch" && <Scratch s={s} act={act} />}
        {g === "quiz" && <Quiz s={s} act={act} />}
        {g === "survey" && <SurveyCard s={s} act={act} />}
      </div>
      <Panel style={{ padding: 13, marginTop: 16, display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Info size={13} color={C.mute2} style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute, lineHeight: 1.6 }}>
          Games are targeted by tier and behaviour, and sequenced so the next reward needs another visit.
        </div>
      </Panel>
    </div>
  );
}

/* ============================== brand feed ============================== */

function FeedTab({ s, act }) {
  const [tag, setTag] = useState("All");
  const [likes, setLikes] = useState({});
  const list = FEED.filter((f) => tag === "All" || f.tag === tag);
  return (
    <div style={{ padding: "4px 0 18px" }}>
      <div style={{ padding: "0 18px" }}>
        <SectionHead eyebrow="Brand feed" title={`The shop window at ${s.mall.short}`} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, padding: "0 18px 14px" }}>
        {FEED_TAGS.map((t) => (
          <button key={t} onClick={() => setTag(t)} className="m3-tap" style={{
            cursor: "pointer", padding: "7px 12px", borderRadius: 20,
            background: tag === t ? "rgba(201,162,39,.11)" : C.ink2,
            border: `1px solid ${tag === t ? "rgba(201,162,39,.42)" : C.line2}`,
            fontFamily: F.ui, fontSize: 11, fontWeight: 600, color: tag === t ? C.foilHi : C.mute,
          }}>{t}</button>
        ))}
      </div>
      <div style={{ padding: "0 18px", display: "grid", gap: 12 }}>
        {list.map((f, i) => {
          const liked = !!likes[f.id];
          return (
            <div key={f.id} className="m3-fade" style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${C.line2}`, background: C.ink2, animationDelay: `${i * .04}s` }}>
              <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(150deg, ${f.tone}, ${C.ink3})`, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <span style={{ fontFamily: F.disp, fontSize: 13, color: C.bone }}>{f.brand[0]}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 12, color: C.bone, fontWeight: 600 }}>{f.brand}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 2 }}>{f.when}</div>
                </div>
                <Chip>{f.tag}</Chip>
              </div>
              <div style={{ height: 118, background: `linear-gradient(148deg, ${f.tone}, ${C.ink3} 72%)`, position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 20% 15%, rgba(255,255,255,.09), transparent 60%)" }} />
              </div>
              <div style={{ padding: "13px 14px 12px" }}>
                <div style={{ fontFamily: F.disp, fontSize: 16, color: C.bone, fontWeight: 600, lineHeight: 1.25 }}>{f.head}</div>
                <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.mute, marginTop: 6, lineHeight: 1.55 }}>{f.body}</div>
                <Rule style={{ margin: "12px 0 10px" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <button onClick={() => setLikes((l) => ({ ...l, [f.id]: !l[f.id] }))} className="m3-tap" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 6 }}>
                    <Heart size={14} color={liked ? "#E0576B" : C.mute} fill={liked ? "#E0576B" : "none"} />
                    <span style={{ fontFamily: F.mono, fontSize: 11, color: liked ? "#E0576B" : C.mute }}>{f.likes + (liked ? 1 : 0)}</span>
                  </button>
                  <button onClick={() => act.toast({ title: "Shared", sub: f.brand + " post" })} className="m3-tap" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 6 }}>
                    <Share2 size={13} color={C.mute} />
                    <span style={{ fontFamily: F.ui, fontSize: 11, color: C.mute }}>Share</span>
                  </button>
                  <div style={{ flex: 1 }} />
                  <button onClick={() => act.toast({ title: "Added to your inbox", sub: f.head })} className="m3-tap" style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 4, color: C.foilHi }}>
                    <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 600 }}>Remind me</span>
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================== profile / inbox / refer ============================== */

function ProfileBody({ s, act, onRestart, onSwitchMall }) {
  const P = PERSONAS[s.persona];
  const opts = tierOf(s.persona);
  return (
    <div>
      <TierCard tier={s.tier} name={s.name} memberId={s.memberId} points={s.points} compact />

      <div style={{ marginTop: 20 }}>
        <Eyebrow>Tier ladder · {P.label}</Eyebrow>
        <div style={{ fontFamily: F.ui, fontSize: 10.5, color: C.mute2, margin: "6px 0 10px" }}>Assigned {P.basis}</div>
        <div style={{ display: "grid", gap: 6 }}>
          {TIER_ORDER.map((t) => {
            const avail = opts.includes(t), on = t === s.tier;
            return (
              <div key={t} style={{
                display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 10,
                background: on ? "rgba(201,162,39,.08)" : C.ink2, opacity: avail ? 1 : .35,
                border: `1px solid ${on ? "rgba(201,162,39,.4)" : C.line2}`,
              }}>
                <div style={{ width: 24, height: 16, borderRadius: 3, background: `linear-gradient(150deg,#2B2725,${C.card} 45%,#0B0A09)`, border: `1px solid ${TIERS[t].foil}33`, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.disp, fontSize: 12.5, letterSpacing: ".16em", textTransform: "uppercase", color: TIERS[t].foil }}>{TIERS[t].label}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute, marginTop: 3 }}>{P.tiers[t] || "Not offered for this segment"}</div>
                </div>
                {on && <Chip color={C.foilHi} bg="rgba(201,162,39,.1)">You</Chip>}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 22 }}>
        <Eyebrow>Points ledger</Eyebrow>
        <Panel style={{ marginTop: 9, padding: 4 }}>
          {s.ledger.length === 0 && <div style={{ padding: 16, textAlign: "center", fontFamily: F.ui, fontSize: 11.5, color: C.mute }}>Nothing yet. Scan a bill or play a game to start it off.</div>}
          {s.ledger.slice(0, 10).map((l, i) => (
            <div key={l.id}>
              {i > 0 && <Rule style={{ margin: "0 12px" }} />}
              <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px" }}>
                <div style={{ width: 24, height: 24, borderRadius: 7, display: "grid", placeItems: "center", background: l.dir === "earn" ? "rgba(80,184,72,.1)" : "rgba(201,162,39,.1)", flexShrink: 0 }}>
                  {l.dir === "earn" ? <TrendingUp size={11} color={C.greenHi} /> : <Gift size={11} color={C.foilHi} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: F.ui, fontSize: 11.5, color: C.bone, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.label}</div>
                  <div style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, marginTop: 2 }}>{l.when}</div>
                </div>
                <span style={{ fontFamily: F.mono, fontSize: 11.5, fontWeight: 700, color: l.dir === "earn" ? C.greenHi : C.foilHi }}>
                  {l.dir === "earn" ? "+" : "−"}{num(l.pts)}
                </span>
              </div>
            </div>
          ))}
        </Panel>
      </div>

      <div style={{ marginTop: 22 }}>
        <Eyebrow>Reach us anywhere</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginTop: 9 }}>
          {[[Smartphone, "Mobile app", "You're here"], [Monitor, "Web app", "Same balance"], [MessageCircle, "WhatsApp", "Bot + alerts"]].map(([Ic, l, sub]) => (
            <div key={l} style={{ padding: "12px 8px", borderRadius: 11, background: C.ink2, border: `1px solid ${C.line2}`, textAlign: "center" }}>
              <Ic size={15} color={C.foil} />
              <div style={{ fontFamily: F.ui, fontSize: 10, color: C.bone, marginTop: 7, fontWeight: 600 }}>{l}</div>
              <div style={{ fontFamily: F.ui, fontSize: 8.5, color: C.mute2, marginTop: 2 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 22, display: "grid", gap: 8 }}>
        <Btn kind="ghost" full onClick={onSwitchMall}><Store size={14} /> Switch mall · {s.mall.short}</Btn>
        <Btn kind="ghost" full onClick={onRestart}><LogOut size={14} /> Restart the demo</Btn>
      </div>

      <div style={{ fontFamily: F.ui, fontSize: 9, color: C.mute2, marginTop: 16, lineHeight: 1.7, textAlign: "center" }}>
        Demo build. Tier rules, earn rates and burn mechanisms follow the programme deck.
        Tenant names, offers and feed posts are placeholder content.
      </div>
    </div>
  );
}

function InboxBody({ s, act }) {
  const iconOf = { tier: Crown, booking: CalendarCheck, offer: Tag, event: Ticket, points: Coins };
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {s.inbox.map((m) => {
        const Ic = iconOf[m.kind] || Bell;
        return (
          <div key={m.id} style={{ display: "flex", gap: 11, padding: 12, borderRadius: 12, background: C.ink2, border: `1px solid ${m.fresh ? "rgba(201,162,39,.3)" : C.line2}` }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, display: "grid", placeItems: "center", background: "rgba(201,162,39,.09)", flexShrink: 0 }}>
              <Ic size={14} color={C.foil} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontFamily: F.ui, fontSize: 12, color: C.bone, fontWeight: 600 }}>{m.title}</span>
                <span style={{ fontFamily: F.ui, fontSize: 9.5, color: C.mute2, flexShrink: 0 }}>{m.when}</span>
              </div>
              <div style={{ fontFamily: F.ui, fontSize: 11, color: C.mute, marginTop: 4, lineHeight: 1.5 }}>{m.body}</div>
              <div style={{ display: "flex", gap: 5, marginTop: 8 }}>
                {m.via.map((v) => <Chip key={v}>{v}</Chip>)}
              </div>
            </div>
          </div>
        );
      })}
      <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 6, lineHeight: 1.7, textAlign: "center" }}>
        One orchestration layer sends each of these to push, WhatsApp, email or SMS — whichever channel the member actually uses.
      </div>
    </div>
  );
}

function ReferBody({ s, act }) {
  const code = "M3M-" + s.persona.slice(0, 2) + "-" + s.memberId.slice(-4);
  const newMember = EARN[6].v[s.tier];
  const booking = EARN[7].v[s.tier];
  return (
    <div>
      <div style={{ padding: "18px 16px", borderRadius: 14, textAlign: "center", background: "radial-gradient(circle at 50% 0%, rgba(201,162,39,.12), transparent 70%)", border: `1px solid ${C.line}` }}>
        <Eyebrow>Your code</Eyebrow>
        <div style={{ fontFamily: F.mono, fontSize: 22, fontWeight: 700, color: C.foilHi, letterSpacing: ".08em", marginTop: 9 }}>{code}</div>
        <button onClick={() => act.toast({ title: "Code copied" })} className="m3-tap" style={{ marginTop: 12, background: "rgba(237,232,221,.06)", border: `1px solid ${C.line2}`, borderRadius: 9, padding: "8px 16px", cursor: "pointer", color: C.bone, fontFamily: F.ui, fontSize: 11.5, display: "inline-flex", alignItems: "center", gap: 7 }}>
          <Copy size={12} /> Copy code
        </button>
      </div>
      <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
        <Panel style={{ padding: 13, display: "flex", alignItems: "center", gap: 11 }}>
          <Users size={15} color={C.greenHi} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.bone, fontWeight: 600 }}>They join M3M 360</div>
            <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 2 }}>Credited when they complete sign-up</div>
          </div>
          <span style={{ fontFamily: F.mono, fontSize: 12, color: C.greenHi, fontWeight: 700 }}>{newMember}</span>
        </Panel>
        <Panel style={{ padding: 13, display: "flex", alignItems: "center", gap: 11 }}>
          <Coins size={15} color={C.greenHi} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.ui, fontSize: 12, color: C.bone, fontWeight: 600 }}>They book an M3M property</div>
            <div style={{ fontFamily: F.ui, fontSize: 10, color: C.mute2, marginTop: 2 }}>Credited on verified booking</div>
          </div>
          <span style={{ fontFamily: F.mono, fontSize: 12, color: booking === "—" ? C.mute2 : C.greenHi, fontWeight: 700 }}>{booking}</span>
        </Panel>
      </div>
      <Btn full style={{ marginTop: 16 }} onClick={() => act.toast({ title: "Invite sent on WhatsApp", sub: "You'll be credited when they join" })}>
        <MessageCircle size={14} /> Share on WhatsApp
      </Btn>
    </div>
  );
}

/* ============================== iphone chrome ============================== */

function StatusBar() {
  const w = "rgba(255,255,255,.95)";
  return (
    <div style={{
      position: "relative", height: 52, flexShrink: 0, zIndex: 7,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 22px 8px 30px",
    }}>
      <span style={{ fontFamily: F.ui, fontSize: 14, fontWeight: 600, color: w, letterSpacing: ".01em" }}>9:41</span>
      <div style={{ position: "absolute", top: 9, left: "50%", transform: "translateX(-50%)", width: 118, height: 33, background: "#000", borderRadius: 20 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden>
          <rect x="0" y="7.4" width="3" height="3.6" rx="1" fill={w} />
          <rect x="4.7" y="5.2" width="3" height="5.8" rx="1" fill={w} />
          <rect x="9.4" y="2.7" width="3" height="8.3" rx="1" fill={w} />
          <rect x="14" y="0" width="3" height="11" rx="1" fill={w} />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
          <path d="M1.1 4.1a10 10 0 0 1 13.8 0" stroke={w} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M3.8 6.8a6.2 6.2 0 0 1 8.4 0" stroke={w} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M6.4 9.4a2.6 2.6 0 0 1 3.2 0" stroke={w} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden>
          <rect x=".6" y=".6" width="21" height="10.8" rx="3.2" stroke="rgba(255,255,255,.42)" strokeWidth="1.1" />
          <rect x="2.2" y="2.2" width="15" height="7.6" rx="2" fill={w} />
          <path d="M23.4 4.3v3.4c1-.35 1.5-1 1.5-1.7s-.5-1.35-1.5-1.7z" fill="rgba(255,255,255,.45)" />
        </svg>
      </div>
    </div>
  );
}

const HomeBar = () => (
  <div style={{
    position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
    width: 134, height: 5, borderRadius: 5, background: "rgba(237,232,221,.36)", zIndex: 70, pointerEvents: "none",
  }} />
);

/* ============================== app shell ============================== */

const START_QTR = { SILVER: 8400, GOLD: 31200, PLATINUM: 92000, BLACK: 240000 };

function seedInbox(tier, mall, persona) {
  const base = [
    { id: uid(), kind: "tier", title: `You're on ${TIERS[tier].label}`, body: `Double points across all M3M malls this weekend, ${TIERS[tier].label} and above.`, when: "2m", via: ["Push", "WhatsApp"], fresh: true },
    { id: uid(), kind: "booking", title: "Table confirmed at One8 Commune", body: `Tonight, 8:00 PM · 2 guests · ${mall.n}`, when: "1h", via: ["WhatsApp"] },
    { id: uid(), kind: "offer", title: "Flash sale this weekend", body: "Up to 40% off at 20+ brands. Members only.", when: "Yesterday", via: ["Push", "Email"] },
    { id: uid(), kind: "event", title: "You're invited — Diwali Night", body: `Exclusive member evening at ${mall.n}. RSVP now.`, when: "2d", via: ["Push", "Email", "SMS"] },
  ];
  if (persona === "CP") base.splice(1, 0, { id: uid(), kind: "points", title: "Site visit logged", body: "Your registered site visit has been credited to this quarter's tier review.", when: "4h", via: ["WhatsApp"] });
  if (persona === "RESIDENT") base.splice(1, 0, { id: uid(), kind: "points", title: "Home services on call", body: "Your vetted partner directory is live in Rewards.", when: "3h", via: ["Push"] });
  return base;
}

export default function M3M360() {
  const [phase, setPhase] = useState("signin");
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState("home");
  const [sheet, setSheet] = useState(null);
  const [toast, setToast] = useState(null);
  const [narrow, setNarrow] = useState(false);
  const scroller = useRef(null);

  const [s, setS] = useState(null);

  const [dim, setDim] = useState({ w: 393, h: 852 });
  useEffect(() => {
    const check = () => {
      setNarrow(window.innerWidth < 470);
      const byH = Math.min(852, window.innerHeight - 56);
      const byW = (window.innerWidth - 56) * (852 / 393);
      const h = Math.max(560, Math.min(byH, byW));
      setDim({ h, w: Math.round(h * 393 / 852) });
    };
    check(); window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { if (scroller.current) scroller.current.scrollTop = 0; }, [tab]);

  const fireToast = useCallback((t) => {
    setToast(t);
    setTimeout(() => setToast(null), 2600);
  }, []);

  const act = useMemo(() => ({
    open: (k) => setSheet(k),
    toast: fireToast,
    credit: (pts, label, spend = 0, sub) => {
      setS((p) => ({
        ...p, points: p.points + pts,
        qtrSpend: p.qtrSpend + spend,
        campaign: Math.min(7500, p.campaign + spend),
        ledger: [{ id: uid(), dir: "earn", label, pts, when: "Just now" }, ...p.ledger],
      }));
      fireToast({ title: `${num(pts)} mPoints added`, sub: sub || label, pts });
    },
    burn: (pts, label) => {
      setS((p) => ({
        ...p, points: Math.max(0, p.points - pts),
        ledger: [{ id: uid(), dir: "burn", label, pts, when: "Just now" }, ...p.ledger],
        inbox: [{ id: uid(), kind: "offer", title: "Voucher ready", body: `${label} — show the code at the counter.`, when: "Just now", via: ["Push", "WhatsApp"], fresh: true }, ...p.inbox],
      }));
      fireToast({ title: pts ? `${num(pts)} mPoints redeemed` : "Claimed", sub: label, kind: "bad" });
    },
    checkIn: () => {
      setS((p) => {
        if (p.checkedIn) return p;
        const pts = parseInt(EARN[3].v[p.tier]);
        fireToast({ title: `${pts} mPoints added`, sub: "Weekday visit reward", pts });
        return { ...p, checkedIn: true, points: p.points + pts, ledger: [{ id: uid(), dir: "earn", label: "Weekday visit reward", pts, when: "Just now" }, ...p.ledger] };
      });
    },
  }), [fireToast]);

  const start = (mall) => {
    setS({
      ...profile, mall,
      memberId: "M3M " + Math.random().toString().slice(2, 6) + " " + Math.random().toString().slice(2, 6),
      points: START_PTS[profile.tier],
      qtrSpend: START_QTR[profile.tier],
      campaign: 2100, checkedIn: false, ledger: [],
      inbox: seedInbox(profile.tier, mall, profile.persona),
    });
    setTab("home"); setPhase("app");
  };

  const NAV = [
    { k: "home", l: "Home", ic: Home },
    { k: "rewards", l: "Rewards", ic: Gift },
    { k: "scan", l: "Scan", ic: QrCode, center: true },
    { k: "play", l: "Play", ic: Dices },
    { k: "feed", l: "Feed", ic: Newspaper },
  ];

  const screen = (
    <div style={{ position: "relative", height: "100%", background: C.ink, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <Styles />
      {!narrow && <StatusBar />}

      {phase === "signin" && (
        <SignIn onDone={(p) => { setProfile(p); setPhase("mall"); }} />
      )}

      {phase === "mall" && (
        <MallPick profile={profile} onPick={start} onBack={() => setPhase("signin")} />
      )}

      {phase === "app" && s && (
        <>
          {/* header */}
          <div style={{ padding: "12px 18px 12px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${C.line2}`, background: C.ink, zIndex: 6 }}>
            <button onClick={() => setPhase("mall")} className="m3-tap" style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left", flex: 1, minWidth: 0 }}>
              <Eyebrow color={C.mute2}>M3M 360</Eyebrow>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 3 }}>
                <span style={{ fontFamily: F.ui, fontSize: 13.5, color: C.bone, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.mall.n}</span>
                <ChevronDown size={13} color={C.mute} style={{ flexShrink: 0 }} />
              </div>
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 20, background: "rgba(201,162,39,.08)", border: `1px solid ${C.line}` }}>
              <Coins size={12} color={C.foilHi} />
              <Pts v={s.points} size={12} />
            </div>
            <button onClick={() => setSheet("inbox")} className="m3-tap" style={{ position: "relative", background: "rgba(237,232,221,.05)", border: `1px solid ${C.line2}`, borderRadius: 10, width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer" }}>
              <Bell size={15} color={C.mute} />
              <span style={{ position: "absolute", top: 7, right: 8, width: 6, height: 6, borderRadius: 6, background: C.foil, animation: "m3pulse 2s infinite" }} />
            </button>
            <button onClick={() => setSheet("profile")} className="m3-tap" style={{ background: `linear-gradient(150deg, ${TIERS[s.tier].foil}, ${TIERS[s.tier].foil2})`, border: "none", borderRadius: 10, width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer" }}>
              <span style={{ fontFamily: F.disp, fontSize: 13, fontWeight: 700, color: "#161310" }}>{s.name.trim()[0]?.toUpperCase() || "M"}</span>
            </button>
          </div>

          {/* body */}
          <div ref={scroller} className="m3-scroll" style={{ flex: 1, overflowY: "auto", paddingTop: 14 }}>
            <div key={tab} className="m3-fade">
              {tab === "home" && <HomeTab s={s} act={act} go={setTab} />}
              {tab === "rewards" && <RewardsTab s={s} act={act} />}
              {tab === "play" && <PlayTab s={s} act={act} />}
              {tab === "feed" && <FeedTab s={s} act={act} />}
            </div>
            <div style={{ height: 18 }} />
          </div>

          {/* nav */}
          <div style={{ display: "flex", alignItems: "flex-end", padding: "9px 8px 22px", borderTop: `1px solid ${C.line2}`, background: `linear-gradient(180deg, ${C.ink2}, ${C.ink})`, zIndex: 6 }}>
            {NAV.map((n) => {
              const on = tab === n.k;
              if (n.center) return (
                <button key={n.k} onClick={() => setSheet("scan")} className="m3-tap" style={{
                  flex: 1, background: "none", border: "none", cursor: "pointer", display: "grid", justifyItems: "center", gap: 5, padding: 0,
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14, display: "grid", placeItems: "center", marginTop: -18,
                    background: `linear-gradient(160deg, ${C.foilHi}, ${C.foil})`,
                    boxShadow: `0 8px 22px -8px ${C.foil}, 0 0 0 4px ${C.ink}`,
                  }}><QrCode size={19} color="#191307" /></div>
                  <span style={{ fontFamily: F.ui, fontSize: 9, color: C.foilHi, fontWeight: 600 }}>{n.l}</span>
                </button>
              );
              return (
                <button key={n.k} onClick={() => setTab(n.k)} className="m3-tap" style={{
                  flex: 1, background: "none", border: "none", cursor: "pointer", display: "grid", justifyItems: "center", gap: 5, padding: "4px 0 0",
                }}>
                  <n.ic size={17} color={on ? C.foilHi : C.mute2} />
                  <span style={{ fontFamily: F.ui, fontSize: 9, color: on ? C.foilHi : C.mute2, fontWeight: on ? 600 : 500 }}>{n.l}</span>
                </button>
              );
            })}
          </div>

          <Sheet open={sheet === "scan"} onClose={() => setSheet(null)} eyebrow="Earn" title="Scan a bill" full>
            <ScanSheet s={s} act={act} onClose={() => setSheet(null)} />
          </Sheet>
          <Sheet open={sheet === "earn"} onClose={() => setSheet(null)} eyebrow="Earn mechanism" title="Every way you earn" full>
            <EarnSheet tier={s.tier} />
          </Sheet>
          <Sheet open={sheet === "refer"} onClose={() => setSheet(null)} eyebrow="Advocacy" title="Refer and earn">
            <ReferBody s={s} act={act} />
          </Sheet>
          <Sheet open={sheet === "inbox"} onClose={() => setSheet(null)} eyebrow="Communication suite" title="Inbox" full>
            <InboxBody s={s} act={act} />
          </Sheet>
          <Sheet open={sheet === "profile"} onClose={() => setSheet(null)} eyebrow="Membership" title={s.name} full>
            <ProfileBody s={s} act={act}
              onRestart={() => { setSheet(null); setS(null); setProfile(null); setPhase("signin"); }}
              onSwitchMall={() => { setSheet(null); setPhase("mall"); }} />
          </Sheet>

          <Toast t={toast} />
        </>
      )}
      {!narrow && <HomeBar />}
    </div>
  );

  if (narrow) return <div style={{ height: "100dvh", background: C.ink }}>{screen}</div>;

  const rad = Math.round(dim.w * 0.142);
  return (
    <div style={{
      minHeight: "100vh", background: `radial-gradient(80% 60% at 50% -10%, rgba(201,162,39,.09), transparent 60%), #050505`,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24, boxSizing: "border-box",
    }}>
      <Styles />
      <div style={{
        width: dim.w + 22, height: dim.h + 22, borderRadius: rad + 11, padding: 11, boxSizing: "border-box",
        background: "linear-gradient(160deg, #35312D, #0A0908 42%, #232020)",
        boxShadow: "0 50px 100px -30px rgba(0,0,0,.95), 0 0 0 1px rgba(201,162,39,.13)",
        flexShrink: 0,
      }}>
        <div style={{ width: dim.w, height: dim.h, borderRadius: rad, overflow: "hidden", position: "relative", background: C.ink }}>
          {screen}
        </div>
      </div>
    </div>
  );
}
