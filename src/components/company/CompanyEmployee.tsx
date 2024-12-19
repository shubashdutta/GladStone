import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import EmployeeTable from "../../components/table/employees/EmployeesTable";
import {
  useDeleteEmployee,
  useGetAllEmployee,
} from "../../hooks/employee.hook";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import { get } from "../../api/client";
import { PERMISSION } from "../../config/permissions.config";

const CompanyEmployee = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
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

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteEmployee();
  const navigate = useNavigate();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "CONTACT" },
    { title: "JOB TITLE" },
    { title: "PASSPORT NO" },
    { title: "WORK STATION" },
    { title: "VISA ID" },
    { title: "EMIRATE ID" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const onCloseClick = () => {
    setVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onAddBtnClick = () => {
    navigate(`${PATH.addEmployee}`);
  };
  const onEditClick = (id: string) => {
    setId(id);
    navigate(`${PATH.updateEmployee}/${id}`);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.employeedetail}/${id}`);
  };
  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteClient({
        id: id,
      });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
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

  return (
    <>
      <div className="px-8">
        <Heading heading={"Employees"} />
        <CommonFilter
          showSearch
          showCSV={true}
          fileName="Employee list"
          headers={exportHeaders}
          updated={filterData}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Employee"
          onSearchChange={onSearchChange}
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
            <EmployeeTable
              data={getValue(employeeData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={employeeData && getValue(employeeData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Employee"
      />
    </>
  );
};

export default CompanyEmployee;
