import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

function ATSChart({ score }) {
  const data = [
    { name: "Score", value: score },
    { name: "Remaining", value: 100 - score },
  ];

  const COLORS = ["#2563eb", "#e5e7eb"];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 h-full">
      <h2 className="text-2xl font-bold mb-6 text-center">
        ATS Score
      </h2>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={75}
            outerRadius={100}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="text-center -mt-40">
        <h1 className="text-5xl font-bold text-blue-600">
          {score}%
        </h1>

        <p className="text-gray-500 mt-2">
          Overall ATS Score
        </p>
      </div>
    </div>
  );
}

export default ATSChart;