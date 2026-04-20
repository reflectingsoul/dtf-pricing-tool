export const calculateDTF = (l, w, q) => {
  const sheetW = 22.5;
  const sheetL = 39;
  const sheetPrice = 150;
  const margin = 0.25;

  const m1 = l + margin;
  const m2 = w + margin;

  const r1 = Math.floor(sheetW / m1) * Math.floor(sheetL / m2);
  const r2 = Math.floor(sheetW / m2) * Math.floor(sheetL / m1);

  const fit = Math.max(r1, r2);
  if (fit <= 0) throw new Error("Size too large");

  const sheets = Math.ceil(q / fit);
  const baseRate = (sheets * sheetPrice) / q;
  const extra = q > 100 ? 4 : 5;

  const rate = baseRate + extra;
  const total = rate * q;

  return {
    rate: rate.toFixed(2),
    total: Number(total.toFixed(2)),
  };
};