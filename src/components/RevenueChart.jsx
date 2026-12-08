import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function RevenueChart({ data }) {
  return (
    <section className="card" style={{ marginBottom: "1.5rem" }}>
      <h2 className="section-title">Revenue vs Expenses (2026)</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip />
            <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
            <Area type="monotone" dataKey="expenses" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}