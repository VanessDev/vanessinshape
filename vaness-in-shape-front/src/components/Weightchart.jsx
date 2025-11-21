import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Weightchart({ data }) {
  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="measuredAt" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="poids" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
