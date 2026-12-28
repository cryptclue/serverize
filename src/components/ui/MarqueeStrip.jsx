export default function MarqueeStrip({ children, speed = '20s' }) {
  const items = Array.from({ length: 8 }, (_, i) => i);
  return (
    <div className="overflow-hidden bg-foreground border-y border-foreground">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ animationDuration: speed }}
      >
        {items.map((i) => (
          <span
            key={i}
            className="font-mono text-xs tracking-widest text-background px-6 py-2 shrink-0"
          >
            {children}
            <span className="mx-6 text-background/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}