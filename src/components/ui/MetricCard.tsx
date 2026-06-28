interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  color?: "green" | "red" | "default" | "muted";
  disabled?: boolean;
}

export default function MetricCard({ label, value, sub, color = "default", disabled }: MetricCardProps) {
  const colorMap = { green: "#2D8A4E", red: "#DC2626", default: "#1a1a1a", muted: "#9ca3af" };
  return (
    <div className={`metric-card ${disabled ? "opacity-40" : ""}`}>
      <p className="text-[10px] text-gray-500 mb-1">{label}</p>
      <p className="text-base font-bold leading-tight" style={{ color: colorMap[color] }}>
        {value}
      </p>
      {sub && <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}
