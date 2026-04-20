export default function Form({
  length,
  width,
  qty,
  setLength,
  setWidth,
  setQty,
  onAdd,
  editMode
}) {
  return (
    <div className="space-y-3">

      {editMode && (
        <p className="text-xs text-yellow-600">
          Editing item — update and save
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          inputMode="decimal"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          placeholder="Length"
          className="input"
        />
        <input
          type="number"
          inputMode="decimal"
          value={width}
          onChange={(e) => setWidth(e.target.value)}
          placeholder="Width"
          className="input"
        />
      </div>

      <input
        type="number"
        inputMode="numeric"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        placeholder="Quantity"
        className="input"
      />

      <button
        onClick={onAdd}
        disabled={!length || !width || !qty}
        className="btn-primary w-full disabled:opacity-50"
      >
        {editMode ? "Update Item" : "+ Add to List"}
      </button>
    </div>
  );
}