import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

const WPS_EMPLOYEE_HEADERS = [
  "Employee Name",
  "Employee MOL",
  "Employee Account Number",
  "From Date (dd/mm/yyyy)",
  "To Date (dd/mm/yyyy)",
  "Days on Leave",
  "Agent Routing Code",
  "Fixed Salary",
  "Variable Pay HRA Amount",
  "Variable Pay MDA Amount",
  "Variable Pay OA Amount",
  "Variable Pay OTA Amount",
  "Variable Pay CNA Amount",
  "Variable Pay LE Amount",
  "Variable Pay APA Amount",
  "Total Salary of Employee",
] as const;

export const downloadWpsSample = async (): Promise<void> => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("WPS Sample");

  const companyHeaderRows: Array<[string, string | number]> = [
    ["Company MOL", "1234567890"],
    ["Company Name", "Sample Company LLC"],
    ["Total Salary of the file", 5500],
    ["Company STA", "Active"],
  ];

  companyHeaderRows.forEach(([label, value], index) => {
    const row = worksheet.getRow(index + 1);
    row.getCell(1).value = label;
    row.getCell(1).font = { bold: true };
    const valueCell = row.getCell(2);
    valueCell.value = value;
    if (typeof value === "string") {
      valueCell.numFmt = "@";
    }
  });

  // Row 5 intentionally left blank
  const headerRow = worksheet.getRow(6);
  WPS_EMPLOYEE_HEADERS.forEach((header, index) => {
    const cell = headerRow.getCell(index + 1);
    cell.value = header;
    cell.font = { bold: true };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFE2E8F0" },
    };
  });

  const sampleEmployeeRow: Array<string | number> = [
    "John Doe",
    "12345678901234",
    "5211******346730",
    "01/01/2026",
    "31/01/2026",
    0,
    "0303010101",
    5500,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    5500,
  ];

  const dataRow = worksheet.getRow(7);
  sampleEmployeeRow.forEach((value, index) => {
    const cell = dataRow.getCell(index + 1);
    cell.value = value;
    if (typeof value === "string") {
      cell.numFmt = "@";
    }
  });

  WPS_EMPLOYEE_HEADERS.forEach((header, index) => {
    const sampleVal = String(sampleEmployeeRow[index] ?? "");
    worksheet.getColumn(index + 1).width = Math.max(
      header.length + 4,
      sampleVal.length + 4,
      18
    );
  });

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, "wps-sample.xlsx");
};
