import { useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
// import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
// import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
// import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import { Outlet, useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import ManualSalaryTable from "../../components/table/payroll/MannualSalaryTable";
import { useGetAllEmployee } from "../../hooks/employee.hook";
import AddManualSalary from "../../components/modal/payroll/AddManualSalary";
import UpdateManualSalary from "../../components/modal/payroll/UdpateManualSalary";

const ManualSalary = () => {
  const [id, setId] = useState<string>("");
  const [statusModal, setStatusModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  // const [searchValue, setSearchValue] = useState("");
  // const [searchQuery, setSearchQuery] = useState("");
  const [totalPage, setTotalPage] = useState<number>(1);
  const { data: allEmployeeData } = useGetAllEmployee({
    limit: 10,
    page: totalPage,
  });

  const allVisaProcess = getValue(allEmployeeData, "employees.results");
  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "APPROVED AMOUNT" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const navigate = useNavigate();
  const onCloseClick = () => {
    // setVisible(false);
    setUpdateModal(false);
    setStatusModal(false);
  };
  const onDeleteClick = async (id: string) => {
    // setVisible(true);
    setId(id);
  };

  const onEditClick = (id: string) => {
    setId(id);
    setUpdateModal(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.visaDetails}/${id}`);
  };
  const onStatusClick = (id: string) => {
    setId(id);
    setStatusModal(true);
  };
  // const onSearchChange = (val: string) => {
  //   setSearchValue(val);
  // };

  // useEffect(() => {
  //   const debounceSearchUser = debounceApi(
  //     () => setSearchQuery(searchValue),
  //     1000
  //   );
  //   debounceSearchUser();

  //   return () => {
  //     debounceSearchUser.cancel();
  //   };
  // }, [searchValue]);

  // const onClientDelete = async () => {
  //   try {
  //     const response = await deleteClient({
  //       id: id,
  //     });
  //     showSuccessMessage(getValue(response, "message"));
  //     setVisible(false);
  //   } catch (error) {
  //     showErrorMessage(getValue(error, "message"));
  //   }
  // };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setTotalPage(currentPage);
  };

  const pages = [
    { name: "Manual Salary", path: `${PATH.manualSalary}` },
    {
      name: "Pending Salary Request",
      path: `${PATH.advanceSalaryRequest}`,
    },
    {
      name: "Approved Rejected Request",
      path: `${PATH.approvedRejectedSalaryRequest}`,
    },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8 pt-8">
        <CommonFilter
           showSearch
           searchPlaceHolder={"Search ..."}
          showExtraButton={false}
          onExtraButtonCLick={() => {}}
          permissions={[
            PERMISSION.MANAGE_LEGAL_PROCESS,
            PERMISSION.CREATE_LEGAL_PROCESS,
          ]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={
            getValue(allEmployeeData, "employees.results") || []
          }
          tableData={
            <ManualSalaryTable
              data={getValue(allEmployeeData, "employees.results") || []}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
              onStatusClick={onStatusClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={
            allVisaProcess && getValue(allEmployeeData, "employees.totalPages")
          }
        />
      </div>
      {/* <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Visa"
      /> */}
      <AddManualSalary
        visible={statusModal}
        onClose={onCloseClick}
        setVisible={setStatusModal}
        title={"Add Salary Manually"}
        id={id}
      />

      <UpdateManualSalary
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Salary Manually"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default ManualSalary;
