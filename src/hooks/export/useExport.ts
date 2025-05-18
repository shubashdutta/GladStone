import { useCallback } from "react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

interface Header {
  label: string;
  key: string;
}

const useExportToExcel = () => {
  const exportToExcel = useCallback(
    ({
      headers = [] as Header[],
      data = [],
      fileName = "export",
      companyDetails = {
        name: "Company",
        address: "Address",
        company: "",
        workStation: "",
      },
    }) => {
      const numberToColumnLetter = (num: any) => {
        let letters = "";
        while (num > 0) {
          let remainder = (num - 1) % 26;
          letters = String.fromCharCode(65 + remainder) + letters;
          num = Math.floor((num - 1) / 26);
        }
        return letters;
      };

      const getValue = (data: any, key: string) => {
        const value = key.split(".").reduce((acc, part) => acc?.[part], data);
        return value !== undefined && value !== null ? value : "";
      };

      const createExcelFile = async () => {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Data");

        // Merge and set company name
        worksheet.mergeCells(`A1:${numberToColumnLetter(headers.length)}1`);
        worksheet.getCell("A1").value = companyDetails.name;
        worksheet.getCell("A1").font = { bold: true };
        worksheet.getCell("A1").alignment = {
          horizontal: "center",
          vertical: "middle",
        };

        // Merge and set company address
        worksheet.mergeCells(`A2:${numberToColumnLetter(headers.length)}2`);
        worksheet.getCell(
          "A2"
        ).value = `Company Address: ${companyDetails.address}`;
        worksheet.getCell("A2").font = { italic: true };
        worksheet.getCell("A2").alignment = {
          horizontal: "center",
          vertical: "middle",
        };

        // Merge and set branch
        worksheet.mergeCells(`A3:${numberToColumnLetter(headers.length)}3`);
        worksheet.getCell("A3").value = `${
          companyDetails?.company
            ? companyDetails?.company
            : companyDetails?.workStation
            ? companyDetails?.workStation
            : "All Commpanies Data"
        }`;
        worksheet.getCell("A3").font = { italic: true };
        worksheet.getCell("A3").alignment = {
          horizontal: "center",
          vertical: "middle",
        };

        const startRow = 4;

        // Add header row
        headers.forEach((header, index) => {
          const cell = worksheet.getCell(
            `${numberToColumnLetter(index + 1)}${startRow}`
          );
          cell.value = header.label;
          cell.font = { bold: true, size: 12 }; // White font
          cell.alignment = { horizontal: "center" };
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF9CC2E5" },
          };
        });

        // Add data rows
        data.forEach((rowData, rowIndex) => {
          const row = worksheet.getRow(startRow + 1 + rowIndex);
          headers.forEach((header, colIndex) => {
            const value = getValue(rowData, header.key);
            row.getCell(colIndex + 1).value = value;
          });
        });

        // Generate Excel file and trigger download
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(blob, `${fileName}.xlsx`);
      };

      createExcelFile();
    },
    []
  );

  return { exportToExcel };
};

export default useExportToExcel;
