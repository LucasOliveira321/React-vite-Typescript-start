import { Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface PDFExportButtonProps {
  elementId: string;
  filename?: string;
  disabled?: boolean;
}

const PDFExportButton: React.FC<PDFExportButtonProps> = ({
  elementId,
  filename = 'relatorio',
  disabled = false
}) => {
  const exportToPDF = async () => {
    const element = document.getElementById(elementId);
    
    if (!element) {
      console.error('Elemento não encontrado');
      return;
    }

    try {
      const canvas = await html2canvas(element, {
        scale: 2, // Melhora a qualidade
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210; // Largura A4 em mm
      const pageHeight = 295; // Altura A4 em mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Adiciona páginas adicionais se necessário
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
    }
  };

  return (
    <Button
      type="primary"
      icon={<DownloadOutlined />}
      onClick={exportToPDF}
      disabled={disabled}
      style={{ marginLeft: 8 }}
    >
      Exportar para PDF
    </Button>
  );
};

export default PDFExportButton;