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
import { useDeleteShift } from "../../hooks/shift/shifts.hook";
import ShiftTable from "../../components/table/resources/ShiftTable";
import AddShiftsModal from "../../components/modal/shift/AddShiftModal";
import UpdateShiftModal from "../../components/modal/shift/UpdateShiftModal";
import AssignShiftsModal from "../../components/modal/shift/assignshift/AssignShiftModal";
import { PERMISSION } from "../../config/permissions.config";
import { exportToCSV } from "../../utils/export";
import { useGetAllShiftChangeRequests } from "../../hooks/shift/shiftsChange.hook";

const ShiftChangeRequest = () => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [assignShiftVisible, setAssignShiftVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [shiftData, setShiftData] = useState([]);

  const {
    data: allShiftsData,
    isLoading: shiftLoading,
    refetch: shiftRefetch,
  } = useGetAllShiftChangeRequests({
    limit: 10,
    page: currentPage,
  });

  useEffect(() => {
    if (!shiftLoading && allShiftsData) {
      setShiftData(getValue(allShiftsData, "shifts"));
    }
  }, [allShiftsData, shiftLoading]);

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
    shiftRefetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, shiftRefetch]);
  const { mutateAsync: deleteShift, isPending: isDeleting } = useDeleteShift();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "EMPLOYEE NAME" },
    { title: "EMPLOYEE ID" },
    { title: "DESIRED SHIFT" },
    { title: "START DATE" },
    { title: "WORKSTATION" },
    { title: "STATUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    exportToCSV(getValue(allShiftsData, "shifts.results"), "Shifts Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
    setAssignShiftVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };

  const onAddAssignBtnClick = () => {
    setAssignShiftVisible(true);
  };
  const onEditClick = (id: string) => {
    setClientId(id);
    setUpdateModal(true);
  };
  // const onViewClick = (id: string) => {
  //   /* navigate(`${PATH.employeedetail}/${id}`); */
  // };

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

  const onClientDelete = async () => {
    try {
      const response = await deleteShift({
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
        <Heading heading={"Shifts"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          onExtraButtonCLick={onAddAssignBtnClick}
          showButton={true}
          buttonName="Add Shifts"
          showExtraButton={true}
          extraButtonName="Assign Shift"
          showSearch={false}
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_SHIFT, PERMISSION.CREATE_SHIFT]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(shiftData, "results", [])}
          tableData={
            <ShiftTable
              data={getValue(shiftData, "results", [])}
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
          total={shiftData && getValue(shiftData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Shift"
      />
      <AddShiftsModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Shift"}
        id={clientId}
      />
      <AssignShiftsModal
        visible={assignShiftVisible}
        onClose={onCloseClick}
        setVisible={setAssignShiftVisible}
        title={"Assign Shift"}
        id={clientId}
      />
      <UpdateShiftModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Shift"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default ShiftChangeRequest;
