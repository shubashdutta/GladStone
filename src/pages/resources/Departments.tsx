import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import DeleteModal from "../../components/modal/DeleteModal";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { useForm } from "react-hook-form";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import DepartmentTable from "../../components/table/DepartmentTable";
import AddDepartmentModal from "../../components/modal/resource/department/AddDepartmentModal";
import UpdateDepartmentModal from "../../components/modal/resource/department/UpdateDepartmentModal";
import {
  useDeleteDepartment,
  useGetAllDepartments,
} from "../../hooks/department.hook";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Departments = () => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [departmentData, setDepartmentData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allDepartmentData, isLoading: departmentLoading } =
    useGetAllDepartments({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedDepartments = async () => {
    const response = await get({
      url: `api/v1/department/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setDepartmentData(getValue(response, "departments"));
  };

  useEffect(() => {
    if (!departmentLoading && allDepartmentData) {
      setDepartmentData(getValue(allDepartmentData, "departments"));
    }
  }, [allDepartmentData, departmentLoading]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      500
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  useEffect(() => {
    if (searchQuery) {
      fetchSearchedDepartments();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteDepartment();

  const methods = useForm();

  const Header: TableHeader[] = [{ title: "IMAGE" }, { title: "NAME" }];

  /* Checked start */

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setClientId(id);
    setUpdateModal(true);
  };
  // const onViewClick = (id: string) => {
  //   /* navigate(`${PATH.employeedetail}/${id}`); */
  // };

  const onExport = async () => {
    const data = await get({ url: `api/v1/department` });
    exportToCSV(getValue(data, "departments.results"), "Departments Data");
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteClient({
        id: clientId,
      });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
    } catch (error) {
      showErrorMessage(getValue(error, "message"));
    }
  };

  const handlePageChange = (data: any) => {
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"Departments"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Department"
          onSearchChange={onSearchChange}
          permissions={[
            PERMISSION.MANAGE_DEPARTMENT,
            PERMISSION.CREATE_DEPARTMENT,
          ]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(departmentData, "results", [])}
          tableData={
            <DepartmentTable
              data={getValue(departmentData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={() => {}}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={allDepartmentData && getValue(departmentData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Department"
      />
      <AddDepartmentModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Department"}
        id={clientId}
      />
      <UpdateDepartmentModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Department"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default Departments;
