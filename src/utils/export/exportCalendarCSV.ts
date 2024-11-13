// Function to flatten objects for easier processing
function flattenObject(obj: any, prefix: string = ""): any {
  let result: any = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const prop = obj[key];
      const newKey = prefix ? `${prefix}_${key}` : key;
      if (typeof prop === "object" && prop !== null) {
        Object.assign(result, flattenObject(prop, newKey));
      } else {
        result[newKey] = prop;
      }
    }
  }
  return result;
}

// Function to transform API data
function transformData(apiData: any[]): any[] {
  console.log("Raw API Data inside transform function:", apiData);

  // Check if the apiData is valid
  if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
    console.error("Expected apiData to be an array, but received:", apiData);
    return [];
  }

  return apiData.flatMap((entry, entryIndex) => {
    console.log(`Processing Entry ${entryIndex}:`, entry);

    if (
      !entry.result ||
      !Array.isArray(entry.result) ||
      entry.result.length === 0
    ) {
      console.warn(`Entry ${entryIndex}: No results found.`);
      return [];
    }

    return entry.result.flatMap((result: any, resultIndex: number) => {
      console.log(`Processing Result ${resultIndex}:`, result);

      if (
        !result.data ||
        !Array.isArray(result.data) ||
        result.data.length === 0
      ) {
        console.warn(
          `Entry ${entryIndex}, Result ${resultIndex}: No employee data found.`
        );
        return [];
      }

      return result.data.flatMap((employeeData: any, dataIndex: number) => {
        console.log(
          `Entry ${entryIndex}, Result ${resultIndex}, Data ${dataIndex}:`,
          employeeData
        );

        if (!employeeData.employeeDetails) {
          console.warn(
            `Entry ${entryIndex}, Result ${resultIndex}, Data ${dataIndex}: Missing employeeDetails`
          );
          return [];
        }

        const flattenedEmployee = flattenObject(
          employeeData.employeeDetails,
          "employee"
        );

        // Process attendances and leaves
        const attendanceRecords = (employeeData.attendances || []).map(
          (attendance: any, attendanceIndex: number) => {
            if (!attendance) {
              console.warn(
                `Entry ${entryIndex}, Result ${resultIndex}, Data ${dataIndex}, Attendance ${attendanceIndex}: Missing attendance data`
              );
            }
            return {
              ...flattenedEmployee,
              ...flattenObject(attendance || {}, "attendance"),
            };
          }
        );

        const leaveRecords = (employeeData.leaves || []).map(
          (leave: any, leaveIndex: number) => {
            if (!leave) {
              console.warn(
                `Entry ${entryIndex}, Result ${resultIndex}, Data ${dataIndex}, Leave ${leaveIndex}: Missing leave data`
              );
            }
            return {
              ...flattenedEmployee,
              ...flattenObject(leave || {}, "leave"),
            };
          }
        );

        return [...attendanceRecords, ...leaveRecords];
      });
    });
  });
}

// Function to fetch data from API
function fetchData() {
  const url = `https://api.domehrms.com/api/v1/attendance/calendar/?page=1&limit=10&filter={"date":"2024-10-15"}&search=bishal&_=${Date.now()}`;
  fetch(url)
    .then((response) => {
      // Handle 304 Not Modified status
      if (response.status === 304) {
        console.log("Data has not changed since the last request");
        return; // No need to reprocess
      }

      // Handle successful responses
      return response.json();
    })
    .then((data) => {
      if (data && data.success && Array.isArray(data.result)) {
        const transformedData = transformData(data.result);
        console.log("Transformed Data:", transformedData);
      } else {
        console.error("Unexpected API response:", data);
      }
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
}

// Call the fetch function to retrieve and process the data
fetchData();
