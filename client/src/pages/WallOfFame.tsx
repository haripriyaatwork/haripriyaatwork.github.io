const praise = [
  {
    quote: "Great job!! Truly incredible.",
    tone: "rose",
  },
  {
    quote: "Your attention to every detail is something I really admire the most. Keep that zeal & enthusiasm always.",
    tone: "plain",
  },
  {
    quote: "All thanks to you.",
    tone: "deep",
  },
  {
    quote: "Almost 10K views in just 24 hours, without any boosting! Cheers to your confidence and efforts. Superb work! Keep it up!",
    tone: "plain",
  },
  {
    quote: "Superb, Haripriya Mishra!",
    tone: "rose",
  },
] as const;

export default function WallOfFame() {
  return (
    <div className="page wall-of-fame-page">
      <div className="container">
        <header className="page-intro wall-of-fame-intro">
          <span className="eyebrow">KIND WORDS · SHARED ANONYMOUSLY</span>
          <h1>Wall of <em>Fame</em></h1>
          <p>A few words from my work reviews. Every sender’s identity is kept private.</p>
        </header>

        <section className="fame-board" aria-label="Anonymous work-review messages">
          {praise.map((item, index) => (
            <figure className={`fame-quote fame-quote--${item.tone}`} key={item.quote}>
              <span className="fame-quote-mark" aria-hidden="true">“</span>
              <blockquote>{item.quote}</blockquote>
              <figcaption>ANONYMOUS · WORK REVIEW <span>{String(index + 1).padStart(2, "0")}</span></figcaption>
            </figure>
          ))}
        </section>
      </div>
    </div>
  );
}
