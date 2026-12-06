/* Home: editorial opening with a burgundy circular portrait treatment, restrained orbit lines, and five clear identity signals. */
import { useState } from "react";
import { Link } from "wouter";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const identities = [
  { label: "COMMUNICATOR", orbit: "circle-label-communicator", href: "/work" },
  { label: "POET", orbit: "circle-label-poet", href: "/thinking#poetry" },
  { label: "STORYTELLER", orbit: "circle-label-storyteller", href: "/work#bhagla" },
  { label: "RESEARCHER", orbit: "circle-label-researcher", href: "/work#research-proposal" },
  { label: "STRATEGIST", orbit: "circle-label-strategist", href: "/work#strategy" },
];

const interestCapsules = [
  { title: "STRATEGY", detail: "brands · campaigns · positioning", href: "/work#strategy" },
  { title: "WRITING", detail: "stories · copy · journalism", href: "/work#writing" },
  { title: "CREATIVE", detail: "design · video · concepts", href: "/work#video-editing" },
  { title: "DIGITAL", detail: "social · performance · communities", href: "/work#performance-marketing" },
  { title: "PEOPLE", detail: "clients · teams · coordination", href: "/work#strategy" },
];

export default function Home() {
  const [identity, setIdentity] = useState(identities[0].label);

  return (
    <>
      <section className="home-hero container">
        <div className="hero-statement">
          <h1>Jack of all trades,<br /><em>master of none,</em></h1>
          <p className="hero-quote">but oftentimes better than a master of one.</p>
          <p className="hero-note">The career has not been a straight line,<br />rather more of a spectrum.</p>
        </div>
        <div className="identity-stage circular-identity-stage">
          <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
          <div className="portrait-disc">
            <img className="hero-portrait-cutout" src="/manus-storage/haripriya-home-cutout_5885acea.png" alt="Haripriya Mishra in a black sari" />
          </div>
          {identities.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              className={`circle-identity-label ${item.orbit} ${identity === item.label ? "selected" : ""}`}
              onClick={() => setIdentity(item.label)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hero-name">
          <span className="eyebrow">Haripriya Mishra</span>
          <h2>Communicator · Writer · Researcher · Strategist · Creator</h2>
          <Link href="/who-i-am" className="text-link">Who I am <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="spectrum-band">
        <div className="container">
          <div className="spectrum-glass-card">
            <div className="spectrum-card-layout">
              <div className="section-heading">
                <div>
                  <span className="eyebrow" data-section-number="01">The spectrum</span>
                  <h2>A plethora<br /><em className="pink-heading-accent">of interests.</em></h2>
                </div>
              </div>
              <div className="spectrum-interest-list" aria-label="Areas of interest">
                {interestCapsules.map((interest) => (
                  <Link href={interest.href} className="spectrum-interest-capsule" key={interest.title}>
                    <strong>{interest.title}</strong>
                    <span>{interest.detail}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-archive container">
        <div className="section-heading">
          <div>
            <span className="eyebrow" data-section-number="02">The archive</span>
            <h2>Things I’m<br /><em>making room for.</em></h2>
          </div>
          <Link href="/work" className="text-link">Open work archive <ArrowUpRight size={15} /></Link>
        </div>
        <div className="archive-teasers">
          <Link href="/work" className="archive-teaser"><span>WRITING</span><strong>Articles, essays, journalism</strong><ArrowDownRight size={19} /></Link>
          <Link href="/thinking" className="archive-teaser"><span>THINKING</span><strong>Poetry, opinions, observations, unfinished thoughts</strong><ArrowDownRight size={19} /></Link>
          <Link href="/results" className="archive-teaser"><span>PROOF</span><strong>The numbers part, eventually</strong><ArrowDownRight size={19} /></Link>
        </div>
      </section>
    </>
  );
}
