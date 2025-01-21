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
  useGetAllWorkstationWithClient,
} from "../../hooks/workstation.hook";
import WorkstationTable from "../../components/table/resources/WorkstationTable";
import AddWorkstationModal from "../../components/modal/resource/workstation/AddWorkstationModal";
import UpdateWorkstationModal from "../../components/modal/resource/workstation/UpdateWorkstationModal";
import { get } from "../../api/client";
import { PERMISSION } from "../../config/permissions.config";
import { exportToWorkstationCSV } from "../../utils/exportWorkstationCSV";
import { useGetAllClient } from "../../hooks/client.hook";

const WorkStation = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const {
    data: allWorkStationData,

    refetch: refetchWorkStations,
  } = useGetAllWorkstationWithClient({
    limit: 100,
    page: currentPage,
    searchQuery: searchQuery || "",
  });
  const { data: allClientsData } = useGetAllClient({
    limit: 100,
    page: 1,
  });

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
    refetchWorkStations();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, refetchWorkStations]);

  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteWorkstation();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "EMPLOYEES" },
    { title: "LOCATION" },
    { title: "LATITUDE" },
    { title: "LONGITUDE" },
    { title: "RADIUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    try {
      const data = await get({
        url: `api/v1/workstation/employee-data?page=1&limit=${100}`,
      });
      const fields = [
        "name",
        "contact",
        "email",
        "nationality",
        "gender",
        "workstation.name",
        "totalEmployees",
      ];

      const filteredData =
        checkedBoxes.length > 0
          ? getValue(data, "workstations").filter((workstation: any) =>
              checkedBoxes.includes(workstation.workStationDetails._id)
            )
          : getValue(data, "workstations");

      exportToWorkstationCSV(filteredData, "Workstations Data", fields);

      // Clear the checkboxes after export
      setCheckedBoxes([]);
    } catch (error) {
      console.error("Error exporting data:", error);
    }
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

  return (
    <>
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
          tableCheckedData={allWorkStationData}
          tableData={
            <WorkstationTable
              data={allWorkStationData?.workstations?.results}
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
          total={
            allWorkStationData && getValue(allWorkStationData, "totalPages")
          }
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
        allClientsData={allClientsData}
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add WorkStation"}
      />
      <UpdateWorkstationModal
        allClientsData={allClientsData}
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
