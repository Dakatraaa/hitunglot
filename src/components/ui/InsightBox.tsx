export default function InsightBox({ text }: { text: string }) {
  return (
    <div className="insight-box">
      <p className="text-[10px] font-bold text-[#1a5c35] uppercase tracking-wider mb-1.5">
        Insight
      </p>
      <p
        className="text-[11px] leading-relaxed text-[#1a5c35]"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  );
}
