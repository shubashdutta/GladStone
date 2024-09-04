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
import MedicalInsuranceTable from "../../components/table/legalProcess/MedicalInsuranceTable";
import AddMedicalInsuranceModal from "../../components/modal/legalprocess/medicalInsurance/AddMedicalInsuranceModal";
import { useDeleteMedicalInsurance } from "../../hooks/legalprocess/medicalInsurance.hook";
import { useGetAllMedicalInsurance } from "../../hooks/legalprocess/medicalInsurance.hook";
import UpdateMedicalInsuranceModal from "../../components/modal/legalprocess/medicalInsurance/UpdateMedicalInsuranceModal";
import { useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import MedicalInsuranceStatusChangeModal from "../../components/modal/legalprocess/medicalInsurance/UpdateMedicalInsuranceStatus";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";

const MedicalInsurance = () => {
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [medicalInsuranceData, setMedicalInsuranceData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allMedicalInsurancesData, isLoading: medicalInsuranceLoading } =
    useGetAllMedicalInsurance({
      limit: 10,
      page: currentPage,
      refetchData,
    });

  const fetchSearchedEmployees = async () => {
    const response = await get({
      url: `api/v1/process/medical-insurance/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setMedicalInsuranceData(getValue(response, "medicalInsurances"));
  };

  useEffect(() => {
    if (!medicalInsuranceLoading && allMedicalInsurancesData) {
      setMedicalInsuranceData(
        getValue(allMedicalInsurancesData, "medicalInsurances")
      );
    }
  }, [allMedicalInsurancesData, medicalInsuranceLoading]);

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
  const navigate = useNavigate();
  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteMedicalInsurance();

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
    const data = await get({ url: `api/v1/process/medical-insurance` });
    exportToCSV(
      getValue(data, "medicalInsurances.results"),
      "Medical Insurances Data"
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
    navigate(`${PATH.medicalInsuranceDetails}/${id}`);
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
        <Heading heading={"Medical Insurance"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onSearchChange={onSearchChange}
          showExtraButton={true}
          extraButtonName="Apply Medical Insurance"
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
          tableCheckedData={getValue(medicalInsuranceData, "results") || []}
          tableData={
            <MedicalInsuranceTable
              data={getValue(medicalInsuranceData, "results") || []}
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
            medicalInsuranceData && getValue(medicalInsuranceData, "totalPages")
          }
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Medical Insurance"
      />
      <AddMedicalInsuranceModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Medical Insurance"}
        id={id}
      />
      <MedicalInsuranceStatusChangeModal
        visible={statusModal}
        onClose={onCloseClick}
        setVisible={setStatusModal}
        title={"Change Status"}
        id={id}
      />
      <UpdateMedicalInsuranceModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Medical Insurance"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default MedicalInsurance;
