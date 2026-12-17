const items = [
  "Full Stack Developer",
  "Django",
  "React",
  "Node.js",
  "TypeScript",
  "Kabul → Worldwide",
  "Management Systems",
  "AI Chatbots",
];

/** Kinetic marquee strip — the signature divider of award portfolios. */
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
