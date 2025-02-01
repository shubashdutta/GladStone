/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import { PERMISSION } from "../../../config/permissions.config";
import { useGetAllWorkPlan } from "../../../hooks/attendance/workPlan.hook";
import { debounceApi } from "../../../utils/debounce";
import { getValue } from "../../../utils/object";
import CommonFilter from "../../../components/filter/CommonFilter";
import Pagination from "../../../components/pagination/CustomPagination";
import Popup from "../../../components/modal/attendance/Popup";

const WorkPlan = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [checkedBoxes, setCheckedBoxes] = useState<number[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [totalPage, setTotalPage] = useState<number>(1);
  const [selectedWorkplan, setSelectedWorkplan] = useState<number | null>(null);
  const [selectedday, setSelectedDay] = useState<string | null>(null);
  const [selectedempid, setSelectedempid] = useState<string | null>(null);
  const [clickedEmployeeInLeave, setClickedEmployeeInLeave] =
    useState<boolean>(false);

  const { data: allWorkPlansData } = useGetAllWorkPlan({
    limit: 100,
    page: totalPage,
    search: {
      query: searchQuery,
    },
  });

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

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

  const showPopover = (e: any) => {
    e.preventDefault();
    setIsPopupOpen(true);
  };

  function getAllDatesOfMonth(year: number, month: number) {
    const allDates = [];
    const date = new Date(year, month - 1, 1);
    while (date.getMonth() === month - 1) {
      allDates.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return allDates;
  }
  const date = getAllDatesOfMonth(
    new Date().getFullYear(),
    new Date().getMonth()
  );

  const selectAll = () => {
    if (checkedBoxes.length === allWorkPlansData?.workPlans?.results?.length) {
      setCheckedBoxes([]);
    } else {
      const allCheckboxIds = allWorkPlansData?.workPlans?.results?.map(
        (data: any) => data._id
      );
      // console.log(allWorkPlansData && allWorkPlansData.workPlans.results);

      setCheckedBoxes(allCheckboxIds);
    }
  };
  function generateWorkPlan(apiResponse: any) {
    const totalDays = 30;
    const month = "07";
    const year = "2024";
    const workPlan = [];

    const leaveDaysAndIds = apiResponse.map((entry: any) => ({
      leaveDay: entry.leaveDay,
      _id: entry._id,
    }));

    for (let day = 1; day <= totalDays; day++) {
      const formattedDay = String(day).padStart(2, "0");
      const date = new Date(`${year}-${month}-${formattedDay}`);
      // const status = leaveDays.has(day) ? "leave" : "working";
      const status = leaveDaysAndIds.find(
        (entry: any) => entry.leaveDay === day
      )?.leaveDay
        ? "leave"
        : "working";

      const apiResponse = leaveDaysAndIds.find(
        (entry: any) => entry.leaveDay === day
      );

      workPlan.push({ date, status, workplan: apiResponse });
    }
    return workPlan;
  }
  const exportHeaders = [
    { label: "NAME", key: "name" },
    { label: "SUBSTITUTE DATE", key: "substituteDate" },
    { label: "SUBSTITUTE NAMES", key: "substituteNames" },
  ];
  const exportData = allWorkPlansData?.workPlans?.results || [];
  const updated = exportData?.map((data: any) => ({
    ...data,
    substituteDate: data?.workPlans
      ?.map((subdays: any) => subdays?.leaveDay)
      .join(", "),
    substituteNames: data?.workPlans
      ?.map((subdays: any) => subdays?.substitute?.name)
      .join(", "),
  }));
  const filteredData = updated?.filter((data: any) =>
    checkedBoxes.includes(data._id)
  );
  return (
    <>
      <Popup
        isOpen={isPopupOpen}
        setIsOpen={setIsPopupOpen}
        selectedWorkplan={selectedWorkplan}
        selectedDay={selectedday}
        selectedEmpid={selectedempid}
        isinLeave={clickedEmployeeInLeave}
      />
      <div className="w-full">
        <div className="flex gap-2">
          <CommonFilter
            showCSV={true}
            headers={exportHeaders}
            fileName={"Work Plan"}
            updated={filteredData}
            searchPlaceHolder={"Search ..."}
            onSearchChange={onSearchChange}
            permissions={[
              PERMISSION.MANAGE_ATTENDANCE,
              PERMISSION.CREATE_ATTENDANCE,
            ]}
          />
        </div>
        <div className="border h-[28rem] overflow-y-auto no-scrollbar">
          <table className="w-full">
            <thead className="top-0 z-20 sticky bg-slate-50 shadow rounded-sm">
              <tr>
                <th className="left-0 sticky bg-slate-50 px-2 p-5 w-8 text-center">
                  <input
                    type="checkbox"
                    id="master"
                    checked={
                      checkedBoxes.length ===
                      allWorkPlansData?.workPlans?.results?.length
                    }
                    onChange={selectAll}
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
                {date.map((date, index) => (
                  <th key={index}>
                    <div
                      className={
                        "flex flex-col text-xs font-normal h-24 items-center justify-center gap-2 mb-6 min-w-10" +
                        " " +
                        (date.getDay() === 0
                          ? "bg-error text-white rounded-md"
                          : "bg-transparent")
                      }
                    >
                      <span>
                        {date.toLocaleDateString("en-US", { weekday: "short" })}
                      </span>
                      <span>{date.getDate()}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allWorkPlansData &&
                getValue(allWorkPlansData, "workPlans.results").map(
                  (employee: any, index: any) => {
                    // console.log(employee._id);

                    return (
                      <tr key={index}>
                        <td className="left-0 z-10 sticky bg-white px-2 p-5 text-center">
                          <input
                            type="checkbox"
                            id={`${employee._id}`}
                            className="text-blue-600 transition duration-150 ease-in-out"
                            onChange={() =>
                              !checkedBoxes.includes(employee._id)
                                ? setCheckedBoxes([
                                    ...checkedBoxes,
                                    employee._id,
                                  ])
                                : setCheckedBoxes(
                                    checkedBoxes.filter(
                                      (id) => id !== employee._id
                                    )
                                  )
                            }
                            checked={checkedBoxes.includes(employee._id)}
                          />
                        </td>
                        <td className="left-7 z-10 sticky bg-white w-10 text-center text-gray-900 text-sm">
                          {index + 1}
                        </td>
                        <td className="left-16 z-10 sticky bg-white p-2 text-gray-900 text-sm">
                          {employee.name}
                        </td>
                        {generateWorkPlan(employee?.workPlans) &&
                          generateWorkPlan(employee?.workPlans)?.map(
                            (day: any, index: any) => {
                              return (
                                <td className="text-center" key={index}>
                                  <div>
                                    {day.workplan && day.workplan.workplan}
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      day.workplan && day.status === "leave"
                                        ? setSelectedWorkplan(day?.workplan)
                                        : setSelectedWorkplan(null);
                                      setSelectedDay(day.date.getDate());
                                      setSelectedempid(employee._id);
                                      setClickedEmployeeInLeave(
                                        day.status === "leave"
                                      );
                                      setTimeout(() => showPopover(e), 100);
                                    }}
                                    className={
                                      "inline-block h-10 w-10  rounded-md" +
                                      " " +
                                      (day.status === "working" &&
                                        "bg-primary") +
                                      " " +
                                      (day.status === "leave" && "bg-error") +
                                      " " +
                                      (day.status === "relive working" &&
                                        "bg-accent")
                                    }
                                  ></button>
                                </td>
                              );
                            }
                          )}
                      </tr>
                    );
                  }
                )}
            </tbody>
          </table>
        </div>
        <Pagination
          handlePageChange={handlePageChange}
          total={
            allWorkPlansData &&
            getValue(allWorkPlansData, "workPlans.totalPages")
          }
        />
      </div>
    </>
  );
};

export default WorkPlan;
