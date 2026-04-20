import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generatePDF = (data, total) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("D. B. PRINTERS", 14, 20);

  doc.setFontSize(10);
  doc.text(new Date().toLocaleDateString(), 14, 28);

  autoTable(doc, {
    startY: 35,
    head: [["Size", "Qty", "Rate", "Total"]],
    body: data.map(d => [
      d.size,
      d.qty,
      "₹" + d.rate,
      "₹" + d.total
    ]),
  });

  doc.text(
    "Total: ₹" + total.toLocaleString("en-IN"),
    14,
    doc.lastAutoTable.finalY + 10
  );

  doc.save("estimate.pdf");
};