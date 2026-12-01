import { useState } from "react";

type Organization = {
  name: string;
  industry: string;
  logo?: string;
  logoTone?: "dark";
};

const organizations: Organization[] = [
  { name: "Padmanabhan", industry: "Clothing", logo: "/industry-logos/padmanabhan.svg" },
  { name: "Between Beats", industry: "Dance Community" },
  { name: "KRA", industry: "Real estate" },
  { name: "Bharat Ke Super Founders", industry: "Reality Show", logo: "/industry-logos/bharat-ke-super-founders.png" },
  { name: "Basesh Gala", industry: "Business Coach Personal Branding", logo: "/industry-logos/basesh-gala.png", logoTone: "dark" },
  { name: "Dr Noble Inasu", industry: "Personal branding", logo: "/industry-logos/dr-noble-inasu.png" },
  { name: "Elcen Machines", industry: "Manufacturing", logo: "/industry-logos/elcen-machines.webp" },
  { name: "Neo Sapients", industry: "AI Software", logo: "/industry-logos/neo-sapients.png" },
  { name: "Zindagi", industry: "AI start up" },
  { name: "Vimson Coatings", industry: "Manufacturing", logo: "/industry-logos/vimson-coatings.png" },
  { name: "Pooja Nalawade", industry: "Insurance Personal Branding", logo: "/industry-logos/pooja-nalawade.png" },
  { name: "GetBelong", industry: "Fintech start up", logo: "/industry-logos/getbelong.webp" },
];

export default function Industries() {
  const [openOrganization, setOpenOrganization] = useState<string | null>(null);

  return (
    <div className="page industries-page">
      <div className="container">
        <header className="page-intro industries-intro">
          <span className="eyebrow">THE PEOPLE & ORGANIZATIONS</span>
          <h1>Industries <em>Wall</em></h1>
          <p>Tap a circle to reveal its industry.</p>
        </header>

        <section className="industries-board" aria-label="Organizations and their industries">
          {organizations.map((organization, index) => {
            const isOpen = openOrganization === organization.name;
            return (
              <button
                className={`industry-tile${isOpen ? " is-open" : ""}`}
                type="button"
                key={organization.name}
                aria-expanded={isOpen}
                aria-label={`${organization.name}${isOpen ? ` — ${organization.industry}` : " — reveal industry"}`}
                onClick={() => setOpenOrganization(isOpen ? null : organization.name)}
              >
                <span className="industry-tile-number decorative-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="industry-brand-area" aria-hidden={isOpen}>
                  {organization.logo ? (
                    <img
                      className={`industry-logo${organization.logoTone ? ` industry-logo--${organization.logoTone}` : ""}`}
                      src={organization.logo}
                      alt={`${organization.name} logo`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="industry-logo-pending">
                      <span>Logo to be confirmed</span>
                      <small>identity check</small>
                    </span>
                  )}
                </span>
                <span className="industry-reveal" aria-hidden={!isOpen}>
                  <span>{organization.industry}</span>
                </span>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
}
