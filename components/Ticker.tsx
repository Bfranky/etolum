export default function Ticker() {
  const items = [
    "Birthday Celebrations",
    "Dine-In Experience",
    "Premium Cocktails",
    "Live Entertainment",
    "Drive-Through Service",
    "Private Events",
    "Delivery Available",
    "Open Until 11 PM",
  ];

  const doubled = [...items, ...items];

  return (
    <div
      className="py-3 overflow-hidden"
      style={{ background: "var(--gold)", borderTop: "none" }}
    >
      <div className="flex">
        <div className="marquee-track flex whitespace-nowrap gap-0 flex-shrink-0">
          {doubled.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 px-8 text-[10px] tracking-[0.3em] uppercase font-medium"
              style={{ color: "#080808" }}
            >
              {item}
              <span className="w-1 h-1 rounded-full bg-black/30 flex-shrink-0" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
