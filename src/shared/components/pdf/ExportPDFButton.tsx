import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { FilePdfOutlined } from "@ant-design/icons";
import { Space } from "antd";

interface ExportProps {
  setLoading: (value: boolean) => void;
}

const ExportPDFButton: React.FC<ExportProps> = ({ setLoading }) => {
  const handleExport = async () => {
    const element = document.getElementById("pdf-content");
    if (!element) return;

    try {
      setLoading(true);
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        scrollY: -window.scrollY,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = pdfWidth / imgWidth;
      const scaledHeight = imgHeight * ratio;

      let position = 0;

      while (position < scaledHeight) {
        pdf.addImage(imgData, "PNG", 0, -position, pdfWidth, scaledHeight);
        position += pdfHeight;
        if (position < scaledHeight) {
          pdf.addPage();
        }
      }

      pdf.save("dashboard.pdf");
    } catch (error) {
      console.error("Erro ao exportar PDF", error);
    } finally {
      setLoading(false); // desativa o loading
    }
  };

  return (
    // <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
    //   <FilePdfOutlined
    //     onClick={handleExport}
    //     title="Exportar para PDF"
    //     style={{ color: "red", fontSize: "22px" }}
    //   />
    //   <b style={{ marginLeft: "1em" }}>Exportar para PDF</b>
    // </div>
    <Space onClick={handleExport}
      style={{ cursor: 'pointer', padding: '8px', borderRadius: '4px'}}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5f5f5'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
      <FilePdfOutlined style={{ color: "red", fontSize: "22px" }}/>
      <span style={{ color: "var(--gray4)", fontWeight: 500 }}>
        Exportar para PDF
      </span>
    </Space>
  );
};

export default ExportPDFButton;
