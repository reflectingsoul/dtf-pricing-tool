export default function TotalCard({ total, onReset, onPDF }) {
  return (
    <div className="mt-6 bg-gradient-to-br from-blue-600 to-blue-800 
                    text-white p-6 rounded-2xl shadow-md">

      <p className="text-xs opacity-80">NET ESTIMATE</p>

      <h2 className="text-3xl font-bold mt-1">
        ₹{total.toLocaleString("en-IN")}
      </h2>

      <div className="flex justify-center gap-3 mt-5">

        <button
          onClick={onPDF}
          className="px-4 py-1.5 rounded-full text-xs
                     bg-white/10 border border-white/30"
        >
          PDF
        </button>

        <button
          onClick={onReset}
          className="px-4 py-1.5 rounded-full text-xs
                     bg-red-500 border border-red-400"
        >
          Reset
        </button>

      </div>
    </div>
  );
}