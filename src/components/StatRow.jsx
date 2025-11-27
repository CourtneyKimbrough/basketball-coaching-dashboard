export default function StatRow({ left, label, right }) {
  return (
    <div className="grid grid-cols-3 items-center text-center text-sm text-muted-foreground border-t border-[var(--border)]  pt-3">
      <div>{left}</div>
      <div>{label}</div>
      <div>{right}</div>
    </div>
  );
}
