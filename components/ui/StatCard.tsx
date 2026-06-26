interface StatCardProps {
  value: string;
  label: string;
  accent?: "red" | "cyan" | "blue";
}

const accentStyles = {
  red: {
    value: "text-brand-red",
    border: "border-b-brand-red/40",
    glow: "hover:shadow-[0_0_24px_rgba(239,46,50,0.25)]",
    hoverBorder: "hover:border-brand-red/30",
  },
  cyan: {
    value: "text-brand-green",
    border: "border-b-brand-green/40",
    glow: "hover:shadow-[0_0_24px_rgba(0,168,89,0.25)]",
    hoverBorder: "hover:border-brand-green/30",
  },
  blue: {
    value: "text-brand-blue",
    border: "border-b-brand-blue/40",
    glow: "hover:shadow-[0_0_24px_rgba(26,86,219,0.2)]",
    hoverBorder: "hover:border-brand-blue/30",
  },
};

export function StatCard({ value, label, accent = "cyan" }: StatCardProps) {
  const s = accentStyles[accent];
  return (
    <div
      className={`group relative text-center p-6 bg-brand-card border border-brand-border rounded-xl transition-all duration-300 ${s.hoverBorder} ${s.glow} overflow-hidden`}
    >
      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
          accent === "red"
            ? "from-transparent via-brand-red to-transparent"
            : accent === "cyan"
            ? "from-transparent via-brand-green to-transparent"
            : "from-transparent via-brand-blue to-transparent"
        } opacity-60 group-hover:opacity-100 transition-opacity`}
        aria-hidden="true"
      />
      <div className={`font-syne font-bold text-4xl lg:text-5xl mb-2 ${s.value}`}>
        {value}
      </div>
      <div className="text-text-muted text-sm font-inter">{label}</div>
    </div>
  );
}
