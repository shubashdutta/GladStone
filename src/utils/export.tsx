import Papa from "papaparse";

interface Data {
  [key: string]: any;
}

// Utility function to flatten nested objects
function flattenObject(obj: Data, parentKey = "", separator = "."): Data {
  return Object.keys(obj).reduce((acc, key) => {
    const newKey = parentKey ? `${parentKey}${separator}${key}` : key;
    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      Object.assign(acc, flattenObject(obj[key], newKey, separator));
    } else {
      acc[newKey] = obj[key];
    }
    return acc;
  }, {} as Data);
}

// Main function to export data to CSV
export function exportToCSV(apiData: Data[], fileName: string): void {
  const flattenedData = apiData.map((item) => flattenObject(item));
  const csv = Papa.unparse(flattenedData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
