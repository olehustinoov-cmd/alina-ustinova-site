export default function Marquee({
  items,
  variant = "dark",
}: {
  items: string[];
  variant?: "dark" | "light";
}) {
  const repeated = [...items, ...items, ...items, ...items];
  const isDark = variant === "dark";

  return (
    <div
      className={`relative overflow-hidden border-y ${
        isDark
          ? "bg-foreground border-foreground text-background"
          : "bg-background border-line text-foreground"
      } py-6 lg:py-7`}
    >
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "marquee 40s linear infinite" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-serif text-2xl lg:text-3xl px-8 flex items-center gap-8"
          >
            <span className="italic font-light">{item}</span>
            <span className="text-accent">◆</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
      `}</style>
    </div>
  );
}
