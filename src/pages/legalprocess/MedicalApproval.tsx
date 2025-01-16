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
import MedicalApprovalTable from "../../components/table/legalProcess/MedicalApprovalTable";
import {
  useDeleteMedicalApproval,
  useGetAllMedicalApproval,
} from "../../hooks/legalprocess/medicalApproval.hook";
import AddMedicalApprovalModal from "../../components/modal/legalprocess/medicalApproval/AddMedicalApprovalModal";
import UpdateMedicalApprovalModal from "../../components/modal/legalprocess/medicalApproval/UpdateMedicalApprovalModal";
import PATH from "../../constants/path";
import { useNavigate } from "react-router-dom";
import MedicalApprovalStatusChangeModal from "../../components/modal/legalprocess/medicalApproval/UpdateMedicalApprovalStatus";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
const MedicalApproval = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [medicalApprovalData, setMedicalApprovalData] = useState([]);

  const {
    data: allMedicalApprovalsData,
    isLoading: medicalApprovalLoading,
    refetch: medicalApprovalRefetch,
  } = useGetAllMedicalApproval({
    limit: 10,
    page: currentPage,
    search: searchQuery,
    filter: {
      client: globalClient,
      workStation: globalWorkstation,
    },
  });

  // const fetchSearchedMedicalApproval = async () => {
  //   const response = await get({
  //     url: `api/v1/process/medical-approval/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
  //   });

  //   setMedicalApprovalData(getValue(response, "medicalApprovals"));
  // };

  useEffect(() => {
    if (!medicalApprovalLoading && allMedicalApprovalsData) {
      setMedicalApprovalData(
        getValue(allMedicalApprovalsData, "medicalApprovals")
      );
    }
  }, [allMedicalApprovalsData, medicalApprovalLoading]);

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
    medicalApprovalRefetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, globalClient, globalWorkstation, medicalApprovalRefetch]);
  const navigate = useNavigate();
  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteMedicalApproval();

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
    const data = await get({ url: `api/v1/process/medical-approval` });
    exportToCSV(
      getValue(data, "medicalApprovals.results"),
      "Medical Approval Data"
    );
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
    navigate(`${PATH.medicalApprovalDetails}/${id}`);
  };
  const onStatusClick = (id: string) => {
    setId(id);
    setStatusModal(true);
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
    const currentPage = data.selected + 1;
    setCurrentPage(currentPage);
  };

  return (
    <>
      <div className="px-8">
        <Heading heading={"Medical Approval"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onSearchChange={onSearchChange}
          showExtraButton={true}
          extraButtonName="Apply Medical Approval"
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
          tableCheckedData={
            getValue(allMedicalApprovalsData, "workPermits.results") || []
          }
          tableData={
            <MedicalApprovalTable
              data={
                getValue(allMedicalApprovalsData, "workPermits.results") || []
              }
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
            medicalApprovalData && getValue(medicalApprovalData, "totalPages")
          }
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Medical Approval"
      />
      <AddMedicalApprovalModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Medical Approval"}
        id={id}
      />
      <MedicalApprovalStatusChangeModal
        visible={statusModal}
        onClose={onCloseClick}
        setVisible={setStatusModal}
        title={"Change Status"}
        id={id}
      />
      <UpdateMedicalApprovalModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Medical Approval"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default MedicalApproval;
