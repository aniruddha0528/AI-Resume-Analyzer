import jsPDF from "jspdf";

const downloadPDF = (resume) => {
  const doc = new jsPDF();

  let y = 20;

  doc.setFontSize(20);
  doc.text("AI Resume Analysis Report", 20, y);

  y += 15;

  doc.setFontSize(12);

  doc.text(`Resume: ${resume.originalName}`, 20, y);

  y += 10;

  doc.text(
    `Uploaded: ${new Date(resume.createdAt).toLocaleString()}`,
    20,
    y
  );

  y += 15;

  const lines = doc.splitTextToSize(resume.aiAnalysis, 170);

  doc.text(lines, 20, y);

  doc.save("Resume-Analysis.pdf");
};

export default downloadPDF;