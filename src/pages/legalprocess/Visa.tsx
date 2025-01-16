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
import AddVisaModal from "../../components/modal/legalprocess/visa/AddVisaModal";
import {
  useDeleteVisaProcess,
  useGetAllVisaProcess,
} from "../../hooks/legalprocess/visaProcess.hook";
import VisaTable from "../../components/table/legalProcess/VisaTable";
import VisaStatusChangeModal from "../../components/modal/legalprocess/visa/VisaStatusChangeModal";
import UpdateVisaModal from "../../components/modal/legalprocess/visa/UpdateVisaModal";
import { useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { useAuthContext } from "../../hooks/contextConsumer.hook";

const Visa = () => {
  const { globalClient, globalWorkstation } = useAuthContext();
  const [id, setId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [visaData, setVisaData] = useState([]);

  const {
    data: allVisasData,
    isLoading: visaLoading,
    refetch: visaRefetch,
  } = useGetAllVisaProcess({
    limit: 10,
    page: currentPage,
    searchQuery: searchQuery,
    filter: {
      status: "pending",
      client: globalClient,
      workStation: globalWorkstation,
    },
  });

  // const fetchSearchedVisa = async () => {
  //   const response = await get({
  //     url: `api/v1/process/visa-process/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
  //   });

  //   setVisaData(getValue(response, "visaProcess"));
  // };

  useEffect(() => {
    if (!visaLoading && allVisasData) {
      setVisaData(getValue(allVisasData, "visaProcess"));
    }
  }, [allVisasData, visaLoading]);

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
    visaRefetch();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, visaRefetch, globalClient, globalWorkstation]);
  const { mutateAsync: deleteClient, isPending: isDeleting } =
    useDeleteVisaProcess();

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

  const navigate = useNavigate();

  const onExport = async () => {
    const data = await get({ url: `api/v1/process/visa-process` });
    exportToCSV(getValue(data, "visaProcess.results"), "Visa Data");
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
    navigate(`${PATH.visaDetails}/${id}`);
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
  const pages = [
    { name: "Visa", path: `${PATH.visa}` },
    { name: "Visa Approved", path: `${PATH.visaApprove}` },
    { name: "Visa Rejected", path: `${PATH.visaRejected}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />

      <div className="px-8">
        <Heading heading={"Visa"} />
        <CommonFilter
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onSearchChange={onSearchChange}
          showExtraButton={true}
          showSearch
          extraButtonName="Apply Visa"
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
          tableCheckedData={getValue(visaData, "results") || []}
          tableData={
            <VisaTable
              data={getValue(visaData, "results") || []}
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
          total={visaData && getValue(visaData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Visa"
      />
      <AddVisaModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Visa"}
        id={id}
      />
      <VisaStatusChangeModal
        visible={statusModal}
        onClose={onCloseClick}
        setVisible={setStatusModal}
        title={"Change Staus"}
        id={id}
      />
      <UpdateVisaModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Visa"}
        id={id}
        methods={methods}
      />
    </>
  );
};

export default Visa;
