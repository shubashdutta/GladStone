import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { formatDate } from "../../../utils/date";
import {
  useDeletePayroll,
  useGenerateMonthlyPayroll,
  useGetAllPayroll,
} from "../../../hooks/payroll/monthlyPayroll.hook";
import { getValue } from "../../../utils/object";
import { debounceApi } from "../../../utils/debounce";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import PayrollTable from "../../payroll/table/PayrollTable";
import Pagination from "../../../components/pagination/CustomPagination";
import UpdatePayrollDataModal from "../../payroll/modal/UpdatePayrollData";
import DeleteModal from "../../../components/modal/DeleteModal";
import StatusChangeModal from "../../payroll/modal/StatusChangeModal";
import Heading from "../../../components/table/Heading";

import SpecificMonth from "../../payroll/modal/SpecificMonth";
import WpsImportModal from "../../payroll/modal/WpsImportModal";
import WpsReconciliation from "../../payroll/WpsReconciliation";
import WpsTransactionsTable from "../../payroll/table/WpsTransactionsTable";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { FiDownload, FiUpload } from "react-icons/fi";
import { useDownloadWpsSif } from "../../../hooks/payroll/wpsSif.hook";
import { downloadWpsSample } from "../../../lib/export/downloadWpsSample";
import { PERMISSION } from "../../../config/permissions.config";
import PATH from "../../../constants/path";
import { format } from "date-fns";

const CompanyPayroll = ({ id }: { id: string | undefined }) => {
  const { globalClient, globalWorkstation, toDate, formDate, globalCompany } =
    useAuthContext();
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [updateVisible, setUpdateVisible] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [payrollData, setPayrollData] = useState([]);

  const [specificMonth, setSpecificMonth] = useState<boolean>(false);
  const [wpsImportOpen, setWpsImportOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<
    "payment" | "reconciliation" | "transactions"
  >("payment");

  const toDateFormat = toDate && formatDate(toDate, "YYYY-MM-DD");
  const fromDateFormat = formDate && formatDate(formDate, "YYYY-MM-DD");
  const {
    data: allPayrollsData,
    isLoading: payrollLoading,
    refetch: payrollRefetch,
  } = useGetAllPayroll({
    limit: 100,
    page: currentPage,
    searchQuery: searchQuery,
    filter: {
      company: id,
      client: globalClient,
      workStation: globalWorkstation,
      toDate: toDateFormat,
      fromDate: fromDateFormat,
    },
  });
  const { mutateAsync: generateMonthlyPayroll } = useGenerateMonthlyPayroll();
  const { mutateAsync: downloadWpsSif, isPending: isDownloadingSif } =
    useDownloadWpsSif();
  const sifDate = toDateFormat || new Date().toISOString().slice(0, 10);

  const handlePayroll = () => {
    generateMonthlyPayroll();
  };

  useEffect(() => {
    if (!payrollLoading && allPayrollsData) {
      setPayrollData(getValue(allPayrollsData, "advanceSalaries"));
    }
  }, [allPayrollsData, payrollLoading]);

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
    payrollRefetch();
  }, [
    searchQuery,
    globalClient,
    globalWorkstation,
    toDate,
    formDate,
    globalCompany,
  ]);
  const methods = useForm();

  const navigate = useNavigate();

  const { mutateAsync: deleteIncome, isPending: isDeleting } =
    useDeletePayroll();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "COMPANY" },
    { title: "CLIENT" },
    { title: "WORKSTATION" },
    { title: "WORKING DAYS" },
    { title: "DAILY WORKING HOURS" },
    { title: "TOTAL WORKING HOURS" },
    { title: "RATE PER DAY" },
    { title: "SALARY MONTH" },
    { title: "TOTAL WORKING DAYS" },
    { title: "WORKING HOUR" },
    { title: "GROSS SALARY" },
    { title: "OVER TIME" },
    { title: "BASIC SALARY" },
    { title: "LEAVE DAYS" },
    { title: "ALLOWANCE" },
    { title: "ADVANCE" },
    { title: "FINE" },
    // { title: "PERDAY RATE" },

    // { title: "WORKING HOURS" },
    { title: "NET SALARY" },
    { title: "PREPARED BY" },
    { title: "STATUS" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onCloseClick = () => {
    setVisible(false);
    setUpdateVisible(false);
    setUpdateStatus(false);
  };

  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };

  const onEditClick = (id: string) => {
    setUpdateVisible(true);
    setClientId(id);
  };
  const onStatusClick = (id: string) => {
    setUpdateStatus(true);
    setClientId(id);
  };

  const onViewClick = (id: string) => {
    navigate(`${PATH.payrollDetails}/${id}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onDownloadClick = (link: string) => {
    window.open(link, "_blank");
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
      const response = await deleteIncome({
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
  const exportHeaders = [
    { label: "S.N", key: "serialNumber" },
    { label: "NAME", key: "employee.name" },
    { label: "COMPANY", key: "company.name" },
    { label: "WORKSTATION", key: "workStation.name" },
    { label: "W.D.", key: "workingDays" },
    { label: "Rate", key: "dailyRate" },
    { label: "T.W.D.", key: "totalWorkingDays" },
    { label: "G SALARY", key: "totalGrossSalary" },
    { label: "O.T.", key: "overTimeAmount" },
    { label: "B SALARY", key: "basicSalary" },
    { label: "P LEAVE", key: "paidLeaveDays" },
    { label: "LEAVE", key: "leaveTaken" },
    { label: "ALLOWANCE", key: "totalAllowanceAmount" },
    { label: "ADVANCE", key: "advanceSalaryAmount" },
    { label: "FINE", key: "fine" },
    { label: "NET SALARY", key: "netSalary" },
    { label: "PREPARED BY", key: "generatedBy" },
  ];

  const exportData = allPayrollsData?.payrolls?.results || [];

  console.log(allPayrollsData, "export datas");
  const updated = exportData?.map((item: any, index: number) => {
    return {
      ...item,
      serialNumber: index + 1,
      workingDays: item.workingDays,
      perDayRate: item.basicSalary / item.workingDays,
      totalWorkingDays: item.totalPresentDay,
      salaryMonth: format(item?.salaryMonth, "MMMM yyyy"),
    };
  });

  const filterData = updated?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );

  return (
    <>
      <div className="px-8">
        <div className="flex gap-5 mb-4">
          <button
            type="button"
            onClick={() => setActiveTab("payment")}
            className={`px-4 py-2 ${
              activeTab === "payment"
                ? "border-b-2 border-blue-500 text-blue-500"
                : "border-b-2 border-transparent text-gray-500"
            }`}
          >
            Payment
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reconciliation")}
            className={`px-4 py-2 ${
              activeTab === "reconciliation"
                ? "border-b-2 border-blue-500 text-blue-500"
                : "border-b-2 border-transparent text-gray-500"
            }`}
          >
            Reconciliation
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("transactions")}
            className={`px-4 py-2 ${
              activeTab === "transactions"
                ? "border-b-2 border-blue-500 text-blue-500"
                : "border-b-2 border-transparent text-gray-500"
            }`}
          >
            Transactions
          </button>
        </div>
      </div>

      {activeTab === "reconciliation" ? (
        <WpsReconciliation company={id} />
      ) : activeTab === "transactions" ? (
        <div className="px-8 pb-8">
          <WpsTransactionsTable company={id} />
        </div>
      ) : (
        <div className="px-8">
          <div className="flex items-center justify-between gap-4">
            <Heading heading={"Payroll Management"} />
            <div className="flex items-center gap-2">
              {id && (
                <PermissionWrapper
                  permissions={[
                    PERMISSION.MANAGE_PAYROLL,
                    PERMISSION.VIEW_PAYROLL,
                  ]}
                >
                  <button
                    type="button"
                    onClick={() =>
                      downloadWpsSif({ date: sifDate, company: id })
                    }
                    disabled={!id || !sifDate || isDownloadingSif}
                    className="border border-primary text-primary px-3 py-2 rounded-xl flex items-center gap-2 text-sm h-10 hover:bg-primary/5 disabled:opacity-50"
                  >
                    <FiDownload />
                    {isDownloadingSif ? "Downloading..." : "Download SIF"}
                  </button>
                </PermissionWrapper>
              )}
              <PermissionWrapper
                permissions={[
                  PERMISSION.MANAGE_PAYROLL,
                  PERMISSION.CREATE_PAYROLL,
                ]}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void downloadWpsSample()}
                    className="border border-primary text-primary px-3 py-2 rounded-xl flex items-center gap-2 text-sm h-10 hover:bg-primary/10"
                  >
                    <FiDownload />
                    Export WPS Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => setWpsImportOpen(true)}
                    className="bg-primary text-white px-3 py-2 rounded-xl flex items-center gap-2 text-sm h-10 hover:opacity-90"
                  >
                    <FiUpload />
                    Import WPS
                  </button>
                </div>
              </PermissionWrapper>
            </div>
          </div>
        <CommonFilter
          showSearch
          showCSV={true}
          updated={filterData}
          headers={exportHeaders}
          fileName={"Payroll Data"}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => handlePayroll()}
          showButton={true}
          showExtraButton={true}
          extraButtonName="monthly Payroll"
          buttonName="Current Payroll"
          onExtraButtonCLick={() => setSpecificMonth(true)}
          onSearchChange={onSearchChange}
          showDuration={true}
          permissions={[PERMISSION.MANAGE_PAYROLL, PERMISSION.CREATE_PAYROLL]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(allPayrollsData, "payrolls.results", [])}
          tableData={
            <PayrollTable
              data={getValue(allPayrollsData, "payrolls.results", [])}
              onStatusClick={onStatusClick}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onDownLoad={onDownloadClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={payrollData && getValue(payrollData, "totalPages")}
        />

        <UpdatePayrollDataModal
          visible={updateVisible}
          onClose={onCloseClick}
          setVisible={setUpdateVisible}
          title={"Update Payroll Data"}
          id={clientId}
          methods={methods}
        />
        <DeleteModal
          visible={visible}
          onClose={onCloseClick}
          setVisible={setVisible}
          isPending={isDeleting}
          handleDelete={onClientDelete}
          title="Delete Payroll"
        />
        <StatusChangeModal
          visible={updateStatus}
          onClose={onCloseClick}
          setVisible={setUpdateStatus}
          title={"Change Status"}
          id={clientId}
          methods={methods}
        />
        <SpecificMonth isOpen={specificMonth} setIsOpen={setSpecificMonth} />
        <WpsImportModal
          isOpen={wpsImportOpen}
          setIsOpen={setWpsImportOpen}
          onSuccess={() => payrollRefetch()}
        />
        </div>
      )}
    </>
  );
};

export default CompanyPayroll;
