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
import WorkPermitTable from "../../components/table/legalProcess/WorkpermitTable";
import {
  useDeleteworkPermitProcess,
  useGetAllworkPermitProcess,
} from "../../hooks/legalprocess/workPermit.hook";
import AddWorkPermitModal from "../../components/modal/legalprocess/workPermit/AddWorkPermitModal";
import { useNavigate } from "react-router-dom";
import UpdateWorkPermitModal from "../../components/modal/legalprocess/workPermit/UpdateWorkPermitModal";
import PATH from "../../constants/path";
import WorkPermitStatusChangeModal from "../../components/modal/legalprocess/workPermit/UpdateWorkPermitStatus";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import { useAuthContext } from "../../hooks/contextConsumer.hook";

const WorkPermit = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [workPermitData, setWorkPermitData] = useState([]);

  const {
    data: allWorkPermitsData,
    isLoading: workPermitLoading,
    refetch: workPermitRefetch,
  } = useGetAllworkPermitProcess({
    limit: 10,
    page: currentPage,
    search: searchQuery,
    filter: {
      client: globalClient,
      workstation: globalWorkstation,
    },
  });

  // const fetchSearchedWorkPermits = async () => {
  //   const response = await get({
  //     url: `api/v1/process/work-permit/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
  //   });

  //   setWorkPermitData(getValue(response, "workPermits"));
  // };

  useEffect(() => {
    if (!workPermitLoading && allWorkPermitsData) {
      setWorkPermitData(getValue(allWorkPermitsData, "workPermits"));
    }
  }, [allWorkPermitsData, workPermitLoading]);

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
    workPermitRefetch();
  }, [searchQuery, workPermitRefetch, globalClient, globalWorkstation]);
  const navigate = useNavigate();
  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteworkPermitProcess();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "APPLIED FOR" },
    { title: "EMPLOYEE ID" },
    { title: "APPLIED BY" },
    { title: "APPLIED DATE" },
    { title: "PRIORITY" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/process/work-permit` });
    exportToCSV(getValue(data, "workPermits.results"), "WorkPermit Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
    setStatusModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setId(id);
  };
  const onApplyBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setId(id);
    setUpdateModal(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.workPermitDetails}/${id}`);
  };
  const onStatusClick = (id: string) => {
    setId(id);
    setStatusModal(true);
  };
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
        <Heading heading={"Work Permit"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          showSearch
          onSearchChange={onSearchChange}
          showExtraButton={true}
          extraButtonName="Apply Work Permit"
          onExtraButtonCLick={onApplyBtnClick}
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
          tableCheckedData={getValue(workPermitData, "results") || []}
          tableData={
            <WorkPermitTable
              data={getValue(workPermitData, "results") || []}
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
          total={workPermitData && getValue(workPermitData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Work Permit"
      />
      <AddWorkPermitModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Work Permit"}
        id={id}
      />
      <WorkPermitStatusChangeModal
        visible={statusModal}
        onClose={onCloseClick}
        setVisible={setStatusModal}
        title={"Change Staus"}
        id={id}
      />
      <UpdateWorkPermitModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Work Permit"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default WorkPermit;
