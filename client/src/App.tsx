/* App shell: editorial navigation with a deliberate loading → colour → site introduction. */
import { Route, Switch, Link, useLocation } from "wouter";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import Home from "./pages/Home";
import WhoIAm from "./pages/WhoIAm";
import Work from "./pages/Work";
import WallOfFame from "./pages/WallOfFame";
import Thinking from "./pages/Thinking";
import Industries from "./pages/Industries";
import Results from "./pages/Results";
import Resume from "./pages/Resume";
import Connect from "./pages/Connect";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./contexts/ThemeContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export const navItems = [
  { href: "/", label: "Home", group: "explore" },
  { href: "/who-i-am", label: "Who I am", group: "explore" },
  { href: "/work", label: "Work", group: "explore" },
  { href: "/thinking", label: "Thinking", group: "explore" },
  { href: "/wall-of-fame", label: "Wall of Fame", group: "proof" },
  { href: "/industries", label: "Industries", group: "proof" },
  { href: "/results", label: "Results", group: "proof" },
  { href: "/resume", label: "Resume", group: "proof" },
  { href: "/connect", label: "Let's Talk", group: "proof", cta: true },
];

const palettes = [
  { id: "pink", label: "Pink", color: "#d95b79", deep: "#6d263e", rgb: "217,91,121", deepRgb: "109,38,62" },
  { id: "orange", label: "Orange", color: "#e27b52", deep: "#74351f", rgb: "226,123,82", deepRgb: "116,53,31" },
  { id: "yellow", label: "Yellow", color: "#d7ac4d", deep: "#6d5420", rgb: "215,172,77", deepRgb: "109,84,32" },
  { id: "blue", label: "Blue / Purple", color: "#7c73e6", deep: "#322d72", rgb: "124,115,230", deepRgb: "50,45,114" },
];

type IntroStage = "loading" | "palette" | "transition" | "complete";

type NavigationHeart = { id: number; x: number; y: number; dx: number; dy: number; delay: number; rotation: number };

const footerStaticHeartSlots = [
  ...Array.from({ length: 4 }, (_, index) => [
    { x: `${5 + (index % 2) * 4}%`, y: `${28 + index * 16}%`, size: `${34 + (index % 3) * 4}px` },
    { x: `${95 - (index % 2) * 4}%`, y: `${28 + index * 16}%`, size: `${34 + (index % 3) * 4}px` },
  ]).flat(),
  ...Array.from({ length: 10 }, (_, index) => ({
    x: `${14 + (index * 72) / 9}%`,
    y: `${84 + (index % 2) * 6}%`,
    size: `${34 + (index % 4) * 4}px`,
  })),
];

const footerFloatingHeartSlots = Array.from({ length: 10 }, (_, index) => {
  const rise = 132 + (index % 5) * 19;
  return {
    slot: index,
    x: `${26 + (index * 48) / 9}%`,
    bottom: `${5 + (index % 4) * 4}%`,
    delay: `${index * 280}ms`,
    duration: `${4700 + (index % 4) * 350}ms`,
    drift: `${((index % 5) - 2) * 5}px`,
    midDrift: `${((index % 4) - 1.5) * 5}px`,
    rise: `${rise}px`,
    midRise: `${Math.round(rise * 0.48)}px`,
    lateRise: `${Math.round(rise * 0.76)}px`,
    size: `${34 + (index % 4) * 4}px`,
  };
});

type FooterFloatingHeart = typeof footerFloatingHeartSlots[number] & { id: number; popping: boolean };
const footerHeartBurstDirections = [
  { x: -26, y: -26, rotate: -28 },
  { x: -13, y: -34, rotate: -16 },
  { x: 4, y: -37, rotate: 8 },
  { x: 22, y: -28, rotate: 24 },
  { x: 30, y: -8, rotate: 38 },
  { x: 18, y: 16, rotate: 18 },
  { x: -5, y: 20, rotate: -12 },
  { x: -28, y: 10, rotate: -34 },
];

export function EmptyState({ label = "CONTENT TO BE PROVIDED", detail = "This space is designed and ready for the real material." }: { label?: string; detail?: string }) {
  return <div className="empty-state"><span className="empty-bracket">[</span><div><strong>{label}</strong><p>{detail}</p></div><span className="empty-bracket">]</span></div>;
}

function HeartCursor({ pickerOpen = false }: { pickerOpen?: boolean }) {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const targetPosition = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetPosition.current = { x: event.clientX, y: event.clientY };
      setVisible(true);
    };
    const handlePointerOver = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest?.("a, button, input, textarea, [role='button']")) setHovering(true);
    };
    const handlePointerOut = (event: PointerEvent) => {
      if (!(event.relatedTarget as HTMLElement | null)?.closest?.("a, button, input, textarea, [role='button']")) setHovering(false);
    };
    const handlePointerLeave = () => setVisible(false);
    let rendered = { ...targetPosition.current };
    let animationFrame = 0;
    const animate = () => {
      rendered = { x: rendered.x + (targetPosition.current.x - rendered.x) * 0.2, y: rendered.y + (targetPosition.current.y - rendered.y) * 0.2 };
      setPosition(rendered);
      setTrail((current) => [{ x: rendered.x, y: rendered.y }, ...current].slice(0, 12));
      animationFrame = window.requestAnimationFrame(animate);
    };
    animationFrame = window.requestAnimationFrame(animate);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerover", handlePointerOver, { passive: true });
    window.addEventListener("pointerout", handlePointerOut, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerout", handlePointerOut);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <><span className={`heart-trail${visible ? " is-visible" : ""}`} aria-hidden="true">{trail.map((point, index) => <i key={`${point.x}-${point.y}-${index}`} style={{ left: point.x, top: point.y, opacity: (12 - index) / 30, transform: `translate(-50%, -50%) scale(${(12 - index) / 16})` }}>♥</i>)}</span><span className={`heart-cursor${visible ? " is-visible" : ""}${hovering ? " is-hovering" : ""}${pickerOpen ? " is-picker" : ""}`} style={{ left: position.x, top: position.y }} aria-hidden="true">♥</span></>;
}

function PalettePicker({ onChoose }: { onChoose: (paletteId: string, event: MouseEvent<HTMLButtonElement>) => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () => Array.from(dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? []);
    focusable()[0]?.focus({ preventScroll: true });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        return;
      }
      if (event.key !== "Tab") return;
      const choices = focusable();
      if (choices.length === 0) return;
      const first = choices[0];
      const last = choices[choices.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected && !previousFocus.closest("[inert]")) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return <div className="palette-picker" role="dialog" aria-modal="true" aria-labelledby="palette-title">
    <div className="palette-picker-card" ref={dialogRef}>
      <h2 id="palette-title">Hi Human! Choose your favourite colour...</h2>
      <div className="palette-options">
        {palettes.map((palette, index) => <button key={palette.id} className="palette-option" style={{ "--swatch-delay": `${620 + index * 110}ms` } as CSSProperties} type="button" aria-label={`Choose ${palette.label}`} onClick={(event) => onChoose(palette.id, event)}><span className="palette-swatch" style={{ backgroundColor: palette.color }} /></button>)}
      </div>
    </div>
  </div>;
}

function PaletteTransition({ style, onComplete }: { style: CSSProperties; onComplete: () => void }) {
  return <div className="palette-transition" role="status" aria-label="Revealing your colour palette" onAnimationEnd={(event) => { if (event.target === event.currentTarget) onComplete(); }}>
    <span className="palette-transition-orb" style={style} aria-hidden="true" />
  </div>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [introStage, setIntroStage] = useState<IntroStage>("loading");
  const [paletteId, setPaletteId] = useState("pink");
  const [revealStyle, setRevealStyle] = useState<CSSProperties>({});
  const [navigationHearts, setNavigationHearts] = useState<NavigationHeart[]>([]);
  const [footerHeartsActive, setFooterHeartsActive] = useState(false);
  const [footerFloatingHearts, setFooterFloatingHearts] = useState<FooterFloatingHeart[]>(() => footerFloatingHeartSlots.map((slot) => ({ ...slot, id: slot.slot, popping: false })));
  const footerRef = useRef<HTMLElement | null>(null);
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null);
  const pointerDirection = useRef({ x: 0, y: -1 });
  const navigationHeartId = useRef(0);
  const nextFooterFloatingHeartId = useRef(footerFloatingHeartSlots.length);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroStage("palette"), 950);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const palette = palettes.find((item) => item.id === paletteId) || palettes[0];
    document.documentElement.dataset.palette = palette.id;
    document.documentElement.style.setProperty("--pink", palette.color);
    document.documentElement.style.setProperty("--rose", palette.color);
    document.documentElement.style.setProperty("--deep", palette.deep);
    document.documentElement.style.setProperty("--pink-rgb", palette.rgb);
    document.documentElement.style.setProperty("--deep-rgb", palette.deepRgb);
  }, [paletteId]);

  useEffect(() => {
    const trackPointerDirection = (event: PointerEvent) => {
      const previous = lastPointerPosition.current;
      if (previous) {
        const dx = event.clientX - previous.x;
        const dy = event.clientY - previous.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 2) pointerDirection.current = { x: dx / distance, y: dy / distance };
      }
      lastPointerPosition.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener("pointermove", trackPointerDirection, { passive: true });
    return () => window.removeEventListener("pointermove", trackPointerDirection);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    setFooterHeartsActive(false);
    if (!("IntersectionObserver" in window)) {
      setFooterHeartsActive(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setFooterHeartsActive(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [location]);

  const pulseStaticFooterHeart = (event: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.currentTarget.animate([
      { transform: "translate(-50%, -50%) scale(1)", filter: "brightness(1)" },
      { transform: "translate(-50%, -50%) scale(1.42) rotate(-12deg)", filter: "brightness(1.35)" },
      { transform: "translate(-50%, -50%) scale(.9) rotate(8deg)", filter: "brightness(1.2)" },
      { transform: "translate(-50%, -50%) scale(1)", filter: "brightness(1)" },
    ], { duration: 620, easing: "cubic-bezier(.2,.8,.25,1)" });
  };

  const restartFooterFloatingHeart = (heartId: number) => {
    setFooterFloatingHearts((current) => current.map((heart) => {
      if (heart.id !== heartId || !heart.popping) return heart;
      return { ...footerFloatingHeartSlots[heart.slot], id: nextFooterFloatingHeartId.current++, popping: false, delay: "0ms" };
    }));
  };

  const popFooterFloatingHeart = (heartId: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFooterFloatingHearts((current) => current.map((heart) => heart.id === heartId
        ? { ...footerFloatingHeartSlots[heart.slot], id: nextFooterFloatingHeartId.current++, popping: false, delay: "0ms" }
        : heart));
      return;
    }
    setFooterFloatingHearts((current) => current.map((heart) => heart.id === heartId && !heart.popping ? { ...heart, popping: true } : heart));
  };

  const handleNavigationClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX;
    const y = event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY;
    const direction = event.detail === 0 ? { x: 0, y: -1 } : pointerDirection.current;
    const hearts = Array.from({ length: 5 }, (_, index) => {
      const spread = (index - 2) * 0.17;
      const dx = direction.x * Math.cos(spread) - direction.y * Math.sin(spread);
      const dy = direction.x * Math.sin(spread) + direction.y * Math.cos(spread);
      const distance = 38 + (index % 3) * 10;
      return {
        id: navigationHeartId.current++,
        x,
        y,
        dx: Math.round(dx * distance),
        dy: Math.round(dy * distance),
        delay: index * 24,
        rotation: (index - 2) * 32,
      };
    });
    setNavigationHearts((current) => [...current, ...hearts].slice(-30));
  };

  const choosePalette = (nextPaletteId: string, event: MouseEvent<HTMLButtonElement>) => {
    const palette = palettes.find((item) => item.id === nextPaletteId) || palettes[0];
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const farthestCorner = Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y),
    );
    setRevealStyle({
      "--reveal-x": `${x}px`,
      "--reveal-y": `${y}px`,
      "--reveal-diameter": `${Math.ceil(farthestCorner * 2.1)}px`,
      "--reveal-color": palette.color,
    } as CSSProperties);
    setPaletteId(nextPaletteId);
    setIntroStage(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "complete" : "transition");
  };

  const introActive = introStage !== "complete";
  const siteContentClass = introStage === "transition"
    ? "site-content site-content--revealing"
    : introActive
      ? "site-content site-content--hidden"
      : "site-content";

  return <div className="site-shell">
    <HeartCursor pickerOpen={introStage === "palette"} />
    <div className={siteContentClass} aria-hidden={introActive} inert={introActive || undefined}>
      <header className="site-header">
        <Link href="/" className="brand-lockup" onClick={() => setOpen(false)}><span>HARIPRIYA<br /><b>MISHRA</b></span></Link>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return <Link key={item.href} href={item.href} onClick={handleNavigationClick} className={`nav-link${isActive ? " active" : ""}${item.cta ? " nav-link--cta" : ""}`} aria-current={isActive ? "page" : undefined}>
              {item.label}{item.cta && <ArrowUpRight size={14} />}
            </Link>;
          })}
        </nav>
      </header>
      <main tabIndex={-1}>{children}</main>
      <footer className="site-footer" ref={footerRef}>
        <div className="footer-meta"><button className="palette-reopen" type="button" onClick={() => setIntroStage("palette")}>Change colour</button><small>© 2026 Haripriya Mishra. All rights reserved.</small></div>
        <div className={`footer-heart-rise${footerHeartsActive ? " is-active" : ""}`} role="group" aria-label="Interactive heart decorations">
          <div className="footer-static-heart-layer">
            {footerStaticHeartSlots.map((slot, index) => <button key={index} type="button" className={`footer-static-heart${index >= 8 ? " footer-static-heart--base" : ""}`} aria-label="Tap for a heart animation" tabIndex={footerHeartsActive ? 0 : -1} style={{ "--heart-x": slot.x, "--heart-y": slot.y, "--heart-size": slot.size } as CSSProperties} onClick={pulseStaticFooterHeart}>♥</button>)}
          </div>
          <div className="footer-floating-heart-layer">
            {footerFloatingHearts.map((heart) => <button key={heart.id} type="button" className={`footer-floating-heart${heart.popping ? " is-popping" : ""}`} aria-label="Pop floating heart" tabIndex={footerHeartsActive ? 0 : -1} style={{ "--heart-x": heart.x, "--heart-bottom": heart.bottom, "--heart-delay": heart.delay, "--heart-duration": heart.duration, "--heart-drift": heart.drift, "--heart-mid-drift": heart.midDrift, "--heart-rise": heart.rise, "--heart-mid-rise": heart.midRise, "--heart-late-rise": heart.lateRise, "--heart-size": heart.size } as CSSProperties} onClick={() => popFooterFloatingHeart(heart.id)} onAnimationEnd={(event) => { if (event.target === event.currentTarget) restartFooterFloatingHeart(heart.id); }}>
              ♥
              {heart.popping && <span className="footer-heart-burst" aria-hidden="true">{footerHeartBurstDirections.map((particle, index) => <i key={index} style={{ "--burst-x": `${particle.x}px`, "--burst-y": `${particle.y}px`, "--burst-rotate": `${particle.rotate}deg`, "--burst-delay": `${index * 18}ms` } as CSSProperties}>♥</i>)}</span>}
            </button>)}
          </div>
        </div>
      </footer>
    </div>
    {navigationHearts.map((heart) => <span key={heart.id} className="nav-heart-burst" aria-hidden="true" style={{ left: heart.x, top: heart.y, "--heart-dx": `${heart.dx}px`, "--heart-dy": `${heart.dy}px`, "--heart-delay": `${heart.delay}ms`, "--heart-rotation": `${heart.rotation}deg` } as CSSProperties} onAnimationEnd={() => setNavigationHearts((current) => current.filter((item) => item.id !== heart.id))}>♥</span>)}
    {introStage === "loading" && <div className="site-loader" role="status" aria-label="Loading portfolio"><div className="loader-heart">♥</div><span>HARIPRIYA AT WORK</span></div>}
    {introStage === "palette" && <PalettePicker onChoose={choosePalette} />}
    {introStage === "transition" && <PaletteTransition style={revealStyle} onComplete={() => setIntroStage("complete")} />}
  </div>;
}

function Router() { return <Switch><Route path="/" component={Home} /><Route path="/who-i-am" component={WhoIAm} /><Route path="/work" component={Work} /><Route path="/thinking" component={Thinking} /><Route path="/wall-of-fame" component={WallOfFame} /><Route path="/industries" component={Industries} /><Route path="/results" component={Results} /><Route path="/resume" component={Resume} /><Route path="/connect" component={Connect} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>; }
export default function App() { return <ThemeProvider defaultTheme="dark"><TooltipProvider><Toaster /><SiteShell><Router /></SiteShell></TooltipProvider></ThemeProvider>; }
