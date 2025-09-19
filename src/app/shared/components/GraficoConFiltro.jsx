import React, { useState } from "react";
import "../style/components/graficContainer.css";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", value: 5200 },
  { month: "Feb", value: 4800 },
  { month: "Mar", value: 3000 },
  { month: "Apr", value: 3800 },
  { month: "May", value: 3000 },
  { month: "Jun", value: 880 },
  { month: "Jul", value: 2400 },
  { month: "Aug", value: 1200 },
  { month: "Sep", value: 4600 },
  { month: "Oct", value: 2400 },
  { month: "Nov", value: 3200 },
  { month: "Dec", value: 4600 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="grafic-data__container"
        style={{
          background: "#ff00cc",
          color: "white",
          padding: "4px 8px",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      >
        ${payload[0].value}
      </div>
    );
  }
  return null;
};

export default function GraficoConFiltro() {
  const [start, setStart] = useState("Jan");
  const [end, setEnd] = useState("Dec");

  const startIndex = data.findIndex((d) => d.month === start);
  const endIndex = data.findIndex((d) => d.month === end);

  const filteredData =
    startIndex <= endIndex ? data.slice(startIndex, endIndex + 1) : [];

  return (
    <div className="grafic__container">
      <div
        className="grafic__filter"
        style={{ display: "flex", gap: 10, marginBottom: 10 }}
      >
        <select
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="filter-btn"
        >
          {data.map((d) => (
            <option key={d.month} value={d.month}>
              {d.month}
            </option>
          ))}
        </select>

        <select
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="filter-btn">
          {data.map((d) => (
            <option key={d.month} value={d.month}>
              {d.month}
            </option>
          ))}
        </select>
      </div>

      {/* Gráfico */}
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={filteredData}>
          <defs>
            <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff00cc" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#333399" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" stroke="#fff" />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#ff00cc"
            fill="url(#color)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
