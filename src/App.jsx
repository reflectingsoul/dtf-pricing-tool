import { useState } from "react";

import Header from "./components/Header";
import Form from "./components/Form";
import Table from "./components/Table";
import TotalCard from "./components/TotalCard";
import EmptyState from "./components/EmptyState";

import { calculateDTF } from "./utils/calc";
import { generatePDF } from "./utils/pdf";

export default function App() {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [qty, setQty] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAdd = () => {
    if (!length || !width || !qty) return;

    try {
      const res = calculateDTF(
        Number(length),
        Number(width),
        Number(qty)
      );

      const newItem = {
        length: Number(length),
        width: Number(width),
        qty: Number(qty),
        size: `${length}x${width}`,
        ...res,
      };

      if (editIndex !== null) {
        const updated = [...data];
        updated[editIndex] = newItem;
        setData(updated);
        setEditIndex(null);
      } else {
        setData([...data, newItem]);
      }

      setLength("");
      setWidth("");
      setQty("");
    } catch (e) {
      alert(e.message);
    }
  };

  const handleDelete = (index) => {
    setData(data.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setLength("");
      setWidth("");
      setQty("");
    }
  };

  const handleEdit = (index) => {
    const item = data[index];

    setLength(item.length);
    setWidth(item.width);
    setQty(item.qty);
    setEditIndex(index);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const rawTotal = data.reduce((a, b) => a + b.total, 0);
  const finalTotal =
    rawTotal > 0 && rawTotal < 500 ? 500 : rawTotal;

  return (
    <div className="min-h-screen flex justify-center p-4 bg-gray-100">
      <div className="card w-full max-w-md p-6">

        <Header />

        <Form
          length={length}
          width={width}
          qty={qty}
          setLength={setLength}
          setWidth={setWidth}
          setQty={setQty}
          onAdd={handleAdd}
          editMode={editIndex !== null}
        />

        {data.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <Table
              data={data}
              onDelete={handleDelete}
              onEdit={handleEdit}
              editIndex={editIndex}
            />

            <TotalCard
              total={finalTotal}
              onReset={() => {
                setData([]);
                setEditIndex(null);
              }}
              onPDF={() => generatePDF(data, finalTotal)}
            />
          </>
        )}
      </div>
    </div>
  );
}