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

import {
  useDeleteWorkstation,
  useGetAllWorkstationWithEmployee,
} from "../../hooks/workstation.hook";
import WorkstationTable from "../../components/table/resources/WorkstationTable";
import AddWorkstationModal from "../../components/modal/resource/workstation/AddWorkstationModal";
import UpdateWorkstationModal from "../../components/modal/resource/workstation/UpdateWorkstationModal";
import { get } from "../../api/client";
import { PERMISSION } from "../../config/permissions.config";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import { exportToWorkstationCSV } from "../../utils/exportWorkstationCSV";

const WorkStation = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [workStationData, setWorkstationData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allWorkStationData, isLoading: workStationLoading } =
    useGetAllWorkstationWithEmployee({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedWorkStations = async () => {
    const response = await get({
      url: `api/v1/workstation/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setWorkstationData(getValue(response, "workstations.results"));
  };

  useEffect(() => {
    if (!workStationLoading && allWorkStationData) {
      setWorkstationData(getValue(allWorkStationData, "workstations"));
    }
  }, [allWorkStationData, workStationLoading]);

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
      fetchSearchedWorkStations();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteWorkstation();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "EMPLOYEES" },
    { title: "LOCATION" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/workstation/employee-data` });
    const fields = [
      "name",
      "contact",
      "email",
      "nationality",
      "gender",
      "workstation.name",
      "totalEmployees",
    ];

    exportToWorkstationCSV(
      getValue(data, "workstations"),
      "Workstations Data",
      fields
    );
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
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  console.log({ workStationData: workStationData });
  const pages = [
    { name: "Workstation", path: `${PATH.workstation}` },
    { name: "EmployeeList", path: `${PATH.workstationEmployee}` },
  ];
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Workstation"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add WorkStation"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.CREATE_VENDOR]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={workStationData}
          tableData={
            <WorkstationTable
              data={workStationData}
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
          total={workStationData && getValue(workStationData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete WorkStation"
      />
      <AddWorkstationModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add WorkStation"}
      />
      <UpdateWorkstationModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update WorkStation"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default WorkStation;
