/* Let’s Talk: swipe-to-open contact channels with Google Sheet capture and a mailto fallback. */
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";

const directEmail = "mailto:haripriyaatwork@gmail.com?subject=Portfolio%20enquiry";
const contactEndpoint = "https://script.google.com/macros/s/AKfycbw5WSRa67KJIfCGBtZwtjlB-lwnG9GPmK-GticNy1nfSahvTm-qdyTHFETgVFpc-L3B/exec";

type ContactIcon = "mail" | "instagram" | "substack" | "linkedin";
type ContactLink = { label: string; value: string; href: string; icon: ContactIcon; hint: string };

const contactLinks: ContactLink[] = [
  { label: "GMAIL", value: "haripriyaatwork@gmail.com", href: directEmail, icon: "mail", hint: "Open a Gmail compose window" },
  { label: "INSTAGRAM", value: "@fromthepoetess", href: "https://www.instagram.com/fromthepoetess/", icon: "instagram", hint: "Open Instagram" },
  { label: "SUBSTACK", value: "@haripriyamishra", href: "https://substack.com/@haripriyamishra?utm_source=user-menu", icon: "substack", hint: "Open Substack" },
  { label: "LINKEDIN", value: "Haripriya Mishra", href: "https://www.linkedin.com/in/haripriyamishra2301/", icon: "linkedin", hint: "Open LinkedIn" },
];

function ContactMark({ icon }: { icon: ContactIcon }) {
  if (icon === "mail") return <Mail size={22} strokeWidth={1.7} />;
  if (icon === "instagram") return <Instagram size={22} strokeWidth={1.7} />;
  if (icon === "linkedin") return <Linkedin size={22} strokeWidth={1.7} />;
  return <span className="contact-mark-letter" aria-hidden="true">S</span>;
}

function SwipeContact({ link }: { link: ContactLink }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  const updateProgress = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const handleWidth = 52;
    const usableWidth = Math.max(bounds.width - handleWidth - 12, 1);
    const next = Math.min(1, Math.max(0, (clientX - bounds.left - 6 - handleWidth / 2) / usableWidth));
    setProgress(next);
  };

  const openDestination = () => {
    if (link.icon === "mail") {
      window.location.href = link.href;
    } else {
      window.open(link.href, "_blank", "noopener,noreferrer");
    }
    setProgress(0);
    setDragging(false);
  };

  const finishDrag = () => {
    if (progress > 0.78) {
      setProgress(1);
      window.setTimeout(openDestination, 100);
    } else {
      setProgress(0);
      setDragging(false);
    }
  };

  return <div className={`swipe-contact ${dragging ? "is-dragging" : ""}`}>
    <div className="swipe-contact-copy">
      <span className="project-number">{link.label}</span>
      <strong>{link.value}</strong>
    </div>
    <div className="swipe-track" ref={trackRef} style={{ "--swipe-progress": progress } as React.CSSProperties}>
      <span className="swipe-track-fill" aria-hidden="true" />
      <span className="swipe-track-prompt"><ArrowRight size={14} /> Slide to open</span>
      <button
        className="swipe-handle"
        type="button"
        aria-label={`${link.hint} for ${link.value}`}
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); setDragging(true); updateProgress(event.clientX); }}
        onPointerMove={(event) => { if (dragging) updateProgress(event.clientX); }}
        onPointerUp={finishDrag}
        onPointerCancel={() => { setProgress(0); setDragging(false); }}
        onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openDestination(); } }}
      >
        <span className="contact-mark"><ContactMark icon={link.icon} /></span>
      </button>
    </div>
  </div>;
}

export default function Connect() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = `Portfolio enquiry from ${name || "a visitor"}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    if (!contactEndpoint) {
      window.location.href = `${directEmail}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("fallback");
      return;
    }

    setStatus("sending");
    try {
      await fetch(contactEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, email, message, source: window.location.href }),
      });
      formElement.reset();
      setStatus("sent");
    } catch {
      window.location.href = `${directEmail}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("fallback");
    }
  };

  return <section className="page container connect-page"><div className="page-intro"><h1>LET’S<br /><em>TALK.</em></h1><p>For work. For ideas. For research. For writing. For something I haven’t thought of yet.</p></div><div className="connect-grid"><div className="connect-links"><div className="contact-link-list">{contactLinks.map((link) => <SwipeContact link={link} key={link.label} />)}</div></div><form className="connect-form" onSubmit={handleSubmit}><span className="eyebrow">Start a thread</span><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" required type="email" placeholder="you@example.com" /></label><label>What’s on your mind?<textarea name="message" required rows={5} placeholder="A brief, an idea, a question..." /></label><button className="button button-rose" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : status === "sent" ? "Sent to Haripriya" : "Send the signal"} <ArrowUpRight size={15} /></button><a className="direct-email-link" href={directEmail}>Or email directly: <strong>haripriyaatwork@gmail.com</strong> <ArrowUpRight size={14} /></a>{status === "sent" && <p className="form-success">Thanks — your message has been sent.</p>}{status === "fallback" && <p className="form-success">Your email app is ready with the message. If it did not open, use the direct email link above.</p>}</form></div></section>;
}
