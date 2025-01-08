import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import { getValue } from "../../utils/object";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { useGetAllEmployee } from "../../hooks/employee.hook";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import { get } from "../../api/client";
import { PERMISSION } from "../../config/permissions.config";
import EmployeeActionTable from "../table/employees/EmployeeAttendanceActionTable";
import { usePresentAllEmployee } from "../../hooks/attendance/attendance.hook";

const AttendanceActions = () => {
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [employeeData, setEmployeeData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allEmployeesData, isLoading: employeeLoading } =
    useGetAllEmployee({
      limit: 100,
      page: currentPage,
      refetchData,
    });
  const { mutateAsync: markAllPresent } = usePresentAllEmployee();
  const fetchSearchedEmployees = async () => {
    const response = await get({
      url: `api/v1/employee/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setEmployeeData(getValue(response, "employees"));
  };

  useEffect(() => {
    if (!employeeLoading && allEmployeesData) {
      setEmployeeData(getValue(allEmployeesData, "employees"));
    }
  }, [allEmployeesData, employeeLoading]);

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

  useEffect(() => {
    if (searchQuery) {
      fetchSearchedEmployees();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const navigate = useNavigate();

  const Header: TableHeader[] = [
    { title: "NAME" },

    { title: "JOB TITLE" },

    { title: "WORK STATION" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onAddBtnClick = () => {
    navigate(`${PATH.addEmployee}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const handlePageChange = (data: any) => {
    const page = data.selected + 1;
    setCurrentPage(page);
  };
  const exportHeaders = [
    { label: "NAME", key: "name" },
    { label: "CONTACT", key: "contact" },
    { label: "JOB TITLE", key: "job.title" },
    { label: "PASSPORT NO", key: "passport.idNumber" },
    { label: "WORK STATION", key: "workStation.name" },
    { label: "VISA ID", key: "visaId" },
  ];
  const exportData = allEmployeesData?.employees?.results || [];
  const filterData = exportData.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );

  const handlePresentClick = () => {
    markAllPresent();
    // Get the current date and time
    // const currentDate = new Date();
    // const checkIn = currentDate.toISOString();
    // const checkOut = new Date(
    //   currentDate.getTime() + 7 * 60 * 60 * 1000
    // ).toISOString(); // assuming 7-hour workday
    // Create an array of check-in objects for each employeeId in checkedBoxes
    // const checkInData = checkedBoxes.map((employeeId) => ({
    //   checkIn,
    //   checkOut,
    //   employeeId,
    // }));
    // Optionally, you could perform additional operations, like sending this data to an API.
  };

  const handleAbsentClick = () => {
    console.log("Absent clicked");
    // Add your logic here
  };

  const handleOffClick = () => {
    console.log("Off clicked");
    // Add your logic here
  };

  return (
    <>
      <div className="">
        <CommonFilter
          showSearch
          showCSV={true}
          fileName="Employee list"
          headers={exportHeaders}
          updated={filterData}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          onSearchChange={onSearchChange}
          showRadioButton={true}
          onAbsentClick={handleAbsentClick}
          onPresentClick={handlePresentClick}
          onOffClick={handleOffClick}
          permissions={[PERMISSION.MANAGE_EMPLOYEE, PERMISSION.CREATE_EMPLOYEE]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(employeeData, "results", [])}
          tableData={
            <EmployeeActionTable
              data={getValue(employeeData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={employeeData && getValue(employeeData, "totalPages")}
        />
      </div>
    </>
  );
};

export default AttendanceActions;
