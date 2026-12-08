import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { kpiData, revenueData, transactionsData } from "./data/mockData";
import KpiCard from "./components/KpiCard";
import RevenueChart from "./components/RevenueChart";
import TransactionsTable from "./components/TransactionsTable";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <h1>PulseMetrics</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            SaaS Revenue & Operations Overview
          </p>
        </div>
        <button className="btn-theme" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <section className="kpi-grid">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.id} {...kpi} />
        ))}
      </section>

      <RevenueChart data={revenueData} />
      <TransactionsTable transactions={transactionsData} />
    </div>
  );
}