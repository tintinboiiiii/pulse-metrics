export default function KpiCard({ title, value, change, positive }) {
  return (
    <div className="card">
      <p className="kpi-title">{title}</p>
      <p className="kpi-value">{value}</p>
      <span className={positive ? "positive" : "negative"}>
        {change} vs last month
      </span>
    </div>
  );
}