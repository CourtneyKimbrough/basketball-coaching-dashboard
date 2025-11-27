export default function StatRow({ left, label, right }) {
  return (
    <div className="flex justify-between text-sm text-slate-600 border-t border-slate-100 pt-3">
      <div>{ left }</div>
      <div>{ label }</div>
      <div>{ right }</div>
    </div>
  );
}
