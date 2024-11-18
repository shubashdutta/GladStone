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
import AddStaffModal from "../../components/modal/staff/AddStaffModal";
import { useDeleteStaff, useGetAllStaff } from "../../hooks/staff.hooks";
import StaffTable from "../../components/table/staff/StaffTable";
import UpdateStaffModal from "../../components/modal/staff/UpdateStaffModal";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const Staff = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [staffData, setStaffData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allStaffsData, isLoading: staffLoading } = useGetAllStaff({
    limit: 100,
    page: currentPage,
    refetchData,
  });

  const fetchSearchedStaffs = async () => {
    const response = await get({
      url: `api/v1/staff/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setStaffData(getValue(response, "staffs"));
  };

  useEffect(() => {
    if (!staffLoading && allStaffsData) {
      setStaffData(getValue(allStaffsData, "staffs"));
    }
  }, [allStaffsData, staffLoading]);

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
      fetchSearchedStaffs();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteStaffs, isPending: isDeleting } = useDeleteStaff();

  const methods = useForm();

  const Header: TableHeader[] = [{ title: "NAME" }, { title: "ROLES" }];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/staff` });
    exportToCSV(getValue(data, "staffs.results"), "Staffs Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setId(id);
    setUpdateModal(true);
  };
  // const onViewClick = (id: string) => {
  //   /* navigate(`${PATH.employeedetail}/${id}`); */
  // };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteStaffs({
        id: id,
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

  const exportHeaders = [
    { label: "Name", key: "name" },
    { label: "Role", key: "role.label" },
    { label: "Email", key: "email" },
  ];
  const exportData = allStaffsData?.staffs?.results || [];
  const filterData = exportData?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );
  return (
    <>
      <div className="px-8">
        <Heading heading={"Staffs"} />
        <CommonFilter
          showSearch
          updated={filterData}
          headers={exportHeaders}
          fileName="Staffs Data"
          showCSV={true}
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Staffs"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_STAFF, PERMISSION.CREATE_STAFF]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(staffData, "results", [])}
          tableData={
            <StaffTable
              data={getValue(staffData, "results", [])}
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
          total={staffData && getValue(staffData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Staff"
      />
      <AddStaffModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Staff"}
      />
      <UpdateStaffModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Staff"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Staff;
