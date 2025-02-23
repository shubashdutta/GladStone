/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import { PERMISSION } from "../../../config/permissions.config";
import { debounceApi } from "../../../utils/debounce";
import CommonFilter from "../../../components/filter/CommonFilter";
import Pagination from "../../../components/pagination/CustomPagination";
import PopupAttendance from "../modal/PopupAttendance";
import { useCalendar } from "../../../hooks/useCalender";
import { format, subMonths, addMonths } from "date-fns";
import { useGetAllEmployeeAttendanceCalender } from "../../../hooks/attendance/attendance.hook";
import PopupDeleteAttendance from "../modal/PopupDeleteAttendance";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { useMemo } from "react";

const WorkPlan = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [masterChecked, setMasterChecked] = useState(false);

  const { weeks, currentDate, nextMonth, prevMonth } = useCalendar();
  const [checkedBoxes, setCheckedBoxes] = useState<number[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [totalPage, setTotalPage] = useState<number>(1);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  // const [clickedEmployeeInLeave, setClickedEmployeeInLeave] =
  //   useState<boolean>(false);
  const [selectedempid, setSelectedEmpId] = useState<string | null>(null);
  const [deleteAttendance, setDeleteAttendance] = useState(false); // to handle delete condition
  const [status, setStatus] = useState("");
  const date = new Date(currentDate);
  const formattedDate = format(date, "yyyy-M-d");
  const [dates, setDates] = useState(formattedDate);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedday, setSelectedDay] = useState<string | null>(null);
  // const [selectedWorkplan, setSelectedWorkplan] = useState<number | null>(null);
  const { data: calendar, refetch: refetchCalender } =
    useGetAllEmployeeAttendanceCalender({
      limit: 100,
      page: totalPage,
      fromDate: dates,
      refetchData: true,
      search: searchQuery,
      client: globalClient,
      workStation: globalWorkstation,
    });

  const handlePreMonths = () => {
    const previousMonthDate = subMonths(currentDate, 1); // Subtract 1 month from currentDate
    setDates(format(previousMonthDate, "yyyy-MM-dd")); // Format and set the date
  };
  const handleNextMonths = () => {
    const nextMonthDate = addMonths(currentDate, 1); // Add 1 month to currentDate
    setDates(format(nextMonthDate, "yyyy-MM-dd")); // Format and set the date
  };
  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };
  useEffect(() => {
    refetchCalender();
  }, [dates, searchQuery, globalClient, globalWorkstation]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setTotalPage(currentPage);
  };
  const datest = weeks?.flatMap(
    (week) => week?.map((day) => day?.date?.getDate()) // Extracts only day numbers
  );

  // Ensure datest is logged correctly
  console.log("Extracted Dates:", datest);

  const mapping = datest?.map((date) => ({
    label: String(date),
    key: `date_${date}`, // Dynamic key for each date
  }));

  const headers = [
    { label: "Name", key: "name" },
    { label: "Present Days", key: "attendances" },
    { label: "Leave Days", key: "leaves" },
    ...mapping, // Dynamically generated headers for each date
  ];

  console.log("Final Headers:", headers);

  const exportData = calendar?.result?.results || [];

  interface RowData {
    _id: string;
    name: string;
    attendances: string;
    leaves: string;
    [key: string]: string; // Index signature for dynamic date properties
  }

  const updated = exportData?.map((data: any) => {
    console.log("Processing Employee:", data?.employee?.name);
    console.log("Attendances:", data?.attendances);
    console.log("Leaves:", data?.leaves);

    let row: RowData = {
      _id: data?._id || "",
      name: data?.employee?.name || "",
      attendances:
        data?.attendances
          ?.map((att: any) => format(new Date(att?.checkIn), "yyyy-MM-dd"))
          .join(", ") || "",
      leaves:
        data?.leaves
          ?.map((att: any) => format(new Date(att?.startDate), "yyyy-MM-dd"))
          .join(", ") || "",
    };

    // Assign "P" or "A" dynamically
    datest?.forEach((date) => {
      const formattedDate = String(date).padStart(2, "0"); // Ensure two-digit format

      const isPresent = data?.attendances?.some(
        (att: any) => format(new Date(att?.checkIn), "dd") === formattedDate
      );

      const isAbsent = data?.leaves?.some(
        (leave: any) =>
          format(new Date(leave?.startDate), "dd") === formattedDate
      );
      const isOff = data?.paidOffs?.some(
        (off: any) => format(new Date(off?.startDate), "dd") === formattedDate
      );
      row[`date_${date}`] = isPresent
        ? "P"
        : isAbsent
        ? "A"
        : isOff
        ? "OFF"
        : ""; // Assign "P" or "A"
    });

    return row;
  });

  const filteredData = updated?.filter((data: any) =>
    checkedBoxes.includes(data._id)
  );

  console.log("Filtered Data:", filteredData);
  // const selectAll = () => {
  //   if (checkedBoxes.length === allWorkPlansData?.workPlans?.results?.length) {
  //     setCheckedBoxes([]);
  //   } else {
  //     const allCheckboxIds = allWorkPlansData?.workPlans?.results?.map(
  //       (data: any) => data._id
  //     );

  //     setCheckedBoxes(allCheckboxIds);
  //   }
  // };
  const handlePresentAbsence = (
    date: any,
    id: string,
    attendance: any,
    leaveDay: any,
    paidOffs: any
  ) => {
    setSelectedDay(date);
    setSelectedEmpId(id);

    // Find the attendance entry that matches the date
    const presentEntry = attendance.find(
      (att: any) =>
        new Date(att.checkIn).toDateString() === new Date(date).toDateString()
    );
    const isPresent = !!presentEntry; // Convert to boolean
    const presentId = presentEntry ? presentEntry._id : null; // Extract `id` if present

    // Find the leave entry that matches the end date
    const leaveEntry = leaveDay.find((leave: any) => {
      const leaveStartDate = new Date(leave.startDate);
      const currentDate = new Date(date);
      return (
        leaveStartDate.getDate() === currentDate.getDate() &&
        leaveStartDate.getMonth() === currentDate.getMonth() &&
        leaveStartDate.getFullYear() === currentDate.getFullYear()
      );
    });
    const isOnLeave = !!leaveEntry; // Convert to boolean
    const leaveId = leaveEntry ? leaveEntry._id : null; // Extract `id` if on leave
    // Find the leave entry that matches the end date
    const paidEntry = paidOffs.find((leave: any) => {
      const paidStartDate = new Date(leave.startDate);
      const currentDate = new Date(date);
      return (
        paidStartDate.getDate() === currentDate.getDate() &&
        paidStartDate.getMonth() === currentDate.getMonth() &&
        paidStartDate.getFullYear() === currentDate.getFullYear()
      );
    });
    const isOnPaid = !!paidEntry; // Convert to boolean
    const paidId = paidEntry ? paidEntry._id : null; // Extract `id` if on leave

    // Update status and handle popup or delete logic
    if (isPresent) {
      setStatus("present");
      setDeleteAttendance(true);
      setSelectedId(presentId); // Store the present entry id
    } else if (isOnLeave) {
      setStatus("absent");
      setDeleteAttendance(true);
      setSelectedId(leaveId); // Store the leave entry id
    } else if (isOnPaid) {
      setStatus("paidoff");
      setDeleteAttendance(true);
      setSelectedId(paidId); // Store the leave entry id
    } else {
      setStatus("pending");
      setIsPopupOpen(true);
      setSelectedId(null); // No matching id, set to null
    }
  };
  const handleChange = (e: any) => {
    const { id, checked } = e.target;
    if (id === "master") {
      setMasterChecked(checked);
      if (checked) {
        const allCheckboxIds = exportData.map((data: any) =>
          data.workStationDetails ? data.workStationDetails._id : data._id
        );
        setCheckedBoxes(allCheckboxIds);
      } else {
        setCheckedBoxes([]);
      }
    } else {
      const updatedCheckedBoxes = checked
        ? [...checkedBoxes, id]
        : checkedBoxes.filter((boxId) => boxId !== id);

      setCheckedBoxes(updatedCheckedBoxes);

      const allChecked = exportData.every((data: any) =>
        updatedCheckedBoxes.includes(data._id)
      );
      setMasterChecked(allChecked);
    }
  };

  return (
    <>
      {/* <Calendar setDays={setDays} /> */}
      <div className="w-full">
        <div className="w-full flex gap-2">
          <CommonFilter
            showCSV={true}
            updated={filteredData}
            headers={headers}
            showSearch={true}
            fileName="Attendance Calender"
            // onExportButton={onExport}
            searchPlaceHolder={"Search ..."}
            onSearchChange={onSearchChange}
            showDuration={true}
            permissions={[
              PERMISSION.MANAGE_ATTENDANCE,
              PERMISSION.CREATE_ATTENDANCE,
            ]}
          />
        </div>
        <div className="flex gap-5 justify-center items-center bg-slate-50 py-3   ">
          <button
            className="bg-primary text-white text-center w-32 py-1 rounded-md text-sm"
            onClick={() => {
              handlePreMonths(), prevMonth();
            }}
          >
            Previous
          </button>
          <span>{format(currentDate, "MMMM yyyy")}</span>
          <button
            className="bg-primary text-white text-center w-32 py-1 rounded-md text-sm"
            onClick={() => {
              handleNextMonths(), nextMonth();
            }}
          >
            Next
          </button>
        </div>
        <div className="border h-[28rem] overflow-y-scroll mt-2">
          <table className="w-full">
            <thead className="top-0 z-20 sticky bg-slate-50 shadow rounded-sm">
              <tr>
                <th className="left-0 sticky bg-slate-50 px-2 p-5 w-8 text-center">
                  <input
                    type="checkbox"
                    id="master"
                    checked={masterChecked ? true : false}
                    onChange={handleChange}
                    className="text-blue-600 transition duration-150 ease-in-out"
                  />
                </th>
                <th className="left-7 sticky bg-slate-50 w-10 font-normal text-left text-xs">
                  <div className="flex justify-center items-center px-3">
                    <div>
                      <GoTriangleUp className="font-semibold text-black text-sm" />
                      <GoTriangleDown className="-mt-2 font-semibold text-slate-500 text-sm" />
                    </div>
                    #
                  </div>
                </th>
                <th className="left-16 sticky bg-slate-50 font-normal text-[#464F60] text-center text-xs">
                  <div className="flex justify-center items-center font-semibold text-xs uppercase">
                    Name
                    <div>
                      <GoTriangleUp className="font-semibold text-black text-sm" />
                      <GoTriangleDown className="-mt-2 font-semibold text-slate-500 text-sm" />
                    </div>
                  </div>
                </th>
                <th className="w-full flex gap-1">
                  {weeks[0] &&
                    weeks?.map((day, index) => (
                      <th key={index} className="flex gap-1 ">
                        {day?.map((day, index) => (
                          <div
                            key={index}
                            className={`flex flex-col text-xs font-normal h-24 items-center justify-center gap-2 mb-6 min-w-10 ${
                              day.date.getDay() === 0
                                ? "bg-error text-white rounded-md"
                                : "bg-transparent"
                            }`}
                          >
                            <span>
                              {day.date.toLocaleDateString("en-US", {
                                weekday: "short",
                              })}
                            </span>
                            <span>{day.date.getDate()}</span>
                          </div>
                        ))}
                      </th>
                    ))}
                </th>
              </tr>
            </thead>
            <tbody>
              {(calendar?.result?.results || [])?.map(
                (employee: any, index: any) => {
                  return (
                    <tr key={index}>
                      <td className="left-0 z-10 sticky bg-white px-2 p-5 text-center">
                        <input
                          type="checkbox"
                          id={`${employee.employee._id}`}
                          className="text-blue-600 transition duration-150 ease-in-out"
                          onChange={() =>
                            !checkedBoxes.includes(employee.employee._id)
                              ? setCheckedBoxes([
                                  ...checkedBoxes,
                                  employee.employee._id,
                                ])
                              : setCheckedBoxes(
                                  checkedBoxes.filter(
                                    (id) => id !== employee.employee._id
                                  )
                                )
                          }
                          checked={checkedBoxes.includes(employee.employee._id)}
                        />
                      </td>
                      <td className="left-7 z-10 sticky bg-white w-10 text-center text-gray-900 text-sm">
                        {index + 1}
                      </td>
                      <td className="left-16 z-10 sticky bg-white p-2 text-gray-900 text-sm">
                        {employee.employee.name}
                      </td>

                      <td className="w-full flex items-center  py-2 gap-1">
                        {weeks[0] &&
                          weeks?.map((week, weekIndex) => (
                            <td
                              key={weekIndex}
                              className="flex items-center justify-center gap-1"
                            >
                              {week?.map((day, dayIndex) => (
                                <div
                                  key={dayIndex}
                                  onClick={() =>
                                    handlePresentAbsence(
                                      day.date,
                                      employee._id,
                                      employee.attendances,
                                      employee.leaves,
                                      employee.paidOffs
                                    )
                                  }
                                  className={`flex flex-col text-xs font-normal h-10  rounded-md items-center justify-center gap-2 min-w-10 border border-red-200 ${
                                    employee.leaves.some((leave: any) => {
                                      const leaveDate = new Date(
                                        leave.startDate
                                      );
                                      return (
                                        leaveDate.getDate() ===
                                          day.date.getDate() &&
                                        leaveDate.getMonth() ===
                                          day.date.getMonth() &&
                                        leaveDate.getFullYear() ===
                                          day.date.getFullYear()
                                      );
                                    })
                                      ? "bg-red-500 text-white "
                                      : ""
                                  }
                                    ${
                                      employee.attendances.some(
                                        (attendance: any) => {
                                          const attendanceDate = new Date(
                                            attendance.checkIn
                                          );
                                          return (
                                            attendanceDate.getDate() ===
                                              day.date.getDate() &&
                                            attendanceDate.getMonth() ===
                                              day.date.getMonth() &&
                                            attendanceDate.getFullYear() ===
                                              day.date.getFullYear()
                                          );
                                        }
                                      )
                                        ? "bg-green-500 text-white border-none "
                                        : ""
                                    }
                                   ${
                                     employee.paidOffs.some((paidOff: any) => {
                                       const paidDate = new Date(
                                         paidOff.startDate
                                       );
                                       return (
                                         paidDate.getDate() ===
                                           day.date.getDate() &&
                                         paidDate.getMonth() ===
                                           day.date.getMonth() &&
                                         paidDate.getFullYear() ===
                                           day.date.getFullYear()
                                       );
                                     })
                                       ? "bg-yellow-500"
                                       : ""
                                   }
                                    `}
                                >
                                  {/* Display the weekday and date */}
                                  {/* <span>
                                    {day.date.toLocaleDateString("en-US", {
                                      weekday: "short",
                                    })}
                                  </span>
                                  <span>{day.date.getDate()}</span> */}
                                </div>
                              ))}
                            </td>
                          ))}
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          handlePageChange={handlePageChange}
          total={calendar?.result?.totalPages}
        />
      </div>
      <PopupAttendance
        isOpen={isPopupOpen}
        setIsOpen={setIsPopupOpen}
        // selectedWorkplan={selectedWorkplan}
        selectedDay={selectedday}
        selectedEmpid={selectedempid}
        // isinLeave={clickedEmployeeInLeave}
      />
      <PopupDeleteAttendance
        isOpen={deleteAttendance}
        setIsOpen={setDeleteAttendance}
        status={status}
        selectedId={selectedId}
      />
    </>
  );
};

export default WorkPlan;
