export default function Table({ data, onDelete, onEdit, editIndex }) {
  return (
    <div className="mt-6 space-y-2">

      {data.map((d, i) => (
        <div
          key={i}
          className={`fade-up p-4 rounded-xl border flex justify-between items-center transition
          ${
            editIndex === i
              ? "bg-yellow-50 border-yellow-300"
              : "bg-white border-gray-200"
          }`}
        >
          <div>
            <p className="font-semibold">{d.size}</p>
            <p className="text-xs text-gray-500">
              {d.qty} pcs • ₹{d.rate}
            </p>
          </div>

          <div className="flex gap-2">

            <button
              onClick={() => onEdit(i)}
              className="p-2 rounded-lg bg-blue-100 text-blue-600"
            >
              ✏️
            </button>

            <button
              onClick={() => onDelete(i)}
              className="p-2 rounded-lg bg-red-100 text-red-500"
            >
              🗑
            </button>

          </div>
        </div>
      ))}

    </div>
  );
}