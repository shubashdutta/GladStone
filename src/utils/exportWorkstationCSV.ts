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

// Function to transform and flatten the API data with optional fields
function transformData(apiData: Data[], fields?: string[]): Data[] {
  return apiData.flatMap((workstation) => {
    return workstation.employees.map((employee: Data) => {
      const flattenedEmployee = flattenObject(employee);
      const flattenedWorkstation = flattenObject(
        workstation.workStationDetails,
        "workstation"
      );

      const result: Data = {
        ...flattenedEmployee,
        ...flattenedWorkstation,
        totalEmployees: workstation.totalEmployees,
      };

      // If fields are provided, filter the object; otherwise, return the full result
      if (fields && fields.length > 0) {
        const filteredResult: Data = {};
        fields.forEach((field) => {
          if (field in result) {
            filteredResult[field] = result[field];
          }
        });
        return filteredResult;
      }

      return result; // Return all fields if no specific fields are provided
    });
  });
}

// Main function to export data to CSV with optional fields
export function exportToWorkstationCSV(
  apiData: Data[],
  fileName: string,
  fields?: string[]
): void {
  const transformedData = transformData(apiData, fields);
  const csv = Papa.unparse(transformedData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Usage in the onExport function
