import { useEffect, useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import { getValue } from "../../../utils/object";
import { debounceApi } from "../../../utils/debounce";
import Pagination from "../../../components/pagination/CustomPagination";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import PATH from "../../../constants/path";
import { useNavigate } from "react-router-dom";
import { PERMISSION } from "../../../config/permissions.config";
import EmployeeActionTable from "../table/EmployeeAttendanceActionTable";
import { usePresentAllEmployee } from "../../../hooks/attendance/attendance.hook";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { formatDate } from "../../../utils/date";

const AttendanceActions = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [employeeData, setEmployeeData] = useState([]);

  const {
    data: allEmployeesData,
    isLoading: employeeLoading,
    refetch: employeeRefetch,
  } = useGetAllEmployee({
    limit: 100,
    page: currentPage,
    searchQuery: searchQuery,
    filter: {
      client: globalClient,
      workStation: globalWorkstation,
    },
  });
  const { mutateAsync: markAllPresent } = usePresentAllEmployee();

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
    employeeRefetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, globalClient, globalWorkstation]);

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
    const currentDate = formatDate(new Date());
    const data = { attendanceDate: currentDate, employee: checkedBoxes };
    markAllPresent(data);
  };

  const handleAbsentClick = () => {
    console.log("Absent clicked");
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
