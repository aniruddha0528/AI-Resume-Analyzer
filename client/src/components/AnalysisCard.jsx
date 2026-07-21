function AnalysisCard({ title, value, color }) {
  return (
    <div
      className={`rounded-2xl shadow-lg p-6 text-white transition duration-300 hover:scale-105 ${color}`}
    >
      <h3 className="text-lg font-semibold">{title}</h3>

      <h1 className="text-5xl font-bold mt-5">
        {value}
      </h1>
    </div>
  );
}

export default AnalysisCard;