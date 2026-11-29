const praiseScreenshots = [
  {
    id: "great-job",
    src: "/wall-of-fame/great-job.jpg",
    alt: "Anonymous WhatsApp praise: Great Job!! Truly Incredible.",
  },
  {
    id: "attention-to-detail",
    src: "/wall-of-fame/attention-to-detail.jpg",
    alt: "Anonymous WhatsApp praise: Your attention to every detail is something I really admire the most. Keep that zeal and enthusiasm always.",
  },
  {
    id: "all-thanks",
    src: "/wall-of-fame/all-thanks.jpg",
    alt: "Anonymous WhatsApp message: All thanks to you.",
  },
  {
    id: "almost-10k",
    src: "/wall-of-fame/almost-10k.jpg",
    alt: "WhatsApp praise mentioning Haripriya Mishra and celebrating almost 10K views in 24 hours.",
  },
  {
    id: "superb-haripriya",
    src: "/wall-of-fame/superb-haripriya.jpg",
    alt: "WhatsApp praise: Superb, Haripriya Mishra.",
  },
] as const;

export default function WallOfFame() {
  return (
    <div className="page wall-of-fame-page">
      <div className="container">
        <header className="page-intro wall-of-fame-intro">
          <h1>Wall of <em>Fame</em></h1>
        </header>

        <section className="fame-board" aria-label="Praise shared in chat messages">
          {praiseScreenshots.map((item) => (
            <figure className={`fame-message fame-message--${item.id}`} key={item.id}>
              <img src={item.src} alt={item.alt} loading="eager" />
            </figure>
          ))}
        </section>
      </div>
    </div>
  );
}
