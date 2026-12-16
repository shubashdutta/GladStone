import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import { CustomPagination, usePaginationState } from "../../lib/pagination";
import DeleteModal from "../../components/modal/DeleteModal";
import {
  useDeletePayroll,
  useGenerateMonthlyPayroll,
  useGetAllPayroll,
} from "../../hooks/payroll/monthlyPayroll.hook";
import UpdatePayrollDataModal from "./modal/UpdatePayrollData";
import { useForm } from "react-hook-form";
import StatusChangeModal from "./modal/StatusChangeModal";
import { useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { PERMISSION } from "../../config/permissions.config";
import PayrollTable from "./table/PayrollTable";
import SpecificMonth from "./modal/SpecificMonth";
import WpsImportModal from "./modal/WpsImportModal";
import PermissionWrapper from "../../layout/PermissionWrapper";
import { FiDownload, FiUpload } from "react-icons/fi";
import { downloadWpsSample } from "../../lib/export/downloadWpsSample";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { formatDate } from "../../utils/date";
import { format } from "date-fns";
import { useGetAllVendor } from "../../hooks/company/vendor.hook";
import { StatusOptions } from "../../constants/option";
import { useQueries } from "@tanstack/react-query";
import { get } from "../../api/client";

interface VendorOption {
  _id: string;
  companyName: string;
}

const Payroll = () => {
  const {
    globalClient,
    globalWorkstation,
    toDate,
    formDate,
    globalCompany,
    setSelectedMonth,
    selectedMonth,
  } = useAuthContext();
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [updateVisible, setUpdateVisible] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { currentPage, limit, handlePageChange, getPaginationProps } =
    usePaginationState({ initialPage: 1, initialPageSize: 100 });
  const [selectedVendor, setSelectedVendor] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const [specificMonth, setSpecificMonth] = useState<boolean>(false);
  const [wpsImportOpen, setWpsImportOpen] = useState<boolean>(false);

  const {
    data: vendorsData,
    isLoading: vendorsLoading,
    isError: vendorsError,
  } = useGetAllVendor({ limit: 100, page: 1 });
  const remainingVendorPages = useQueries({
    queries: Array.from(
      { length: Math.max(0, (vendorsData?.vendors?.totalPages ?? 1) - 1) },
      (_, index) => {
        const page = index + 2;
        return {
          queryKey: ["vendor", 100, page, false],
          queryFn: (): Promise<{ vendors: { results: VendorOption[] } }> =>
            get({ url: "api/v1/vendor/", params: { page, limit: 100 } }),
        };
      },
    ),
  });
  const loadingVendors =
    vendorsLoading || remainingVendorPages.some((query) => query.isLoading);
  const vendorLoadError =
    vendorsError || remainingVendorPages.some((query) => query.isError);
  const vendors: VendorOption[] = [
    ...(vendorsData?.vendors?.results ?? []),
    ...remainingVendorPages.flatMap(
      (query) => query.data?.vendors.results ?? [],
    ),
  ];

  const toDateFormat = toDate && formatDate(toDate, "YYYY-MM-DD");
  const fromDateFormat = formDate && formatDate(formDate, "YYYY-MM-DD");
  const { data: allPayrollsData, refetch: payrollRefetch } = useGetAllPayroll({
    limit,
    page: currentPage,
    searchQuery: searchQuery,
    filter: {
      company: globalCompany,
      client: globalClient,
      workStation: globalWorkstation,
      toDate: toDateFormat,
      fromDate: fromDateFormat,
      vendor: selectedVendor,
      paymentMethod,
      paymentStatus,
    },
  });
  const { mutateAsync: generateMonthlyPayroll } = useGenerateMonthlyPayroll();

  const handlePayroll = () => {
    generateMonthlyPayroll();
  };

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      1000,
    );
    debounceSearchUser();

    return () => {
      debounceSearchUser.cancel();
    };
  }, [searchValue]);

  useEffect(() => {
    handlePageChange(1);
  }, [
    searchQuery,
    globalClient,
    globalWorkstation,
    toDate,
    formDate,
    globalCompany,
    selectedVendor,
    paymentMethod,
    paymentStatus,
    handlePageChange,
  ]);

  useEffect(() => {
    payrollRefetch();
  }, [
    searchQuery,
    globalClient,
    globalWorkstation,
    toDate,
    formDate,
    globalCompany,
    selectedVendor,
    paymentMethod,
    paymentStatus,
  ]);
  const methods = useForm();

  const navigate = useNavigate();

  const { mutateAsync: deleteIncome, isPending: isDeleting } =
    useDeletePayroll();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "COMPANY" },
    { title: "VENDOR" },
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
    { title: "Payment Due" },
    { title: "Payment Method" },
    { title: "PREPARED BY" },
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
      1000,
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

  const exportHeaders = [
    { label: "S.N", key: "serialNumber" },
    { label: "NAME", key: "employee.name" },
    { label: "COMPANY", key: "company.name" },
    { label: "Rate", key: "dailyRate" },
    { label: "T.W.D.", key: "totalWorkingDays" },
    { label: "G SALARY", key: "totalGrossSalary" },
    { label: "O.T.", key: "overTimeAmount" },
    { label: "B SALARY", key: "basicSalary" },
    { label: "P LEAVE", key: "paidLeaveDays" },
    { label: "N.PLEAVE", key: "leaveTaken" },
    { label: "ALLOWANCE", key: "totalAllowanceAmount" },
    { label: "ADVANCE", key: "advanceSalaryAmount" },
    { label: "FINE", key: "fine" },
    { label: "NET SALARY", key: "netSalary" },
    { label: "P.Due", key: "dueSalary" },
    { label: "P.Method", key: "paymentMethod" },
    { label: "PREPARED BY", key: "generatedBy" },
  ];

  const exportData = allPayrollsData?.payrolls?.results || [];
  const totalItems =
    allPayrollsData?.payrolls?.totalCount ??
    (allPayrollsData?.payrolls?.totalPages
      ? allPayrollsData.payrolls.totalPages * limit
      : exportData.length);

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

  useEffect(() => {
    if (exportData[0]?.salaryMonth) {
      setSelectedMonth(format(exportData[0]?.salaryMonth, "MMMM yyyy"));
    }
  }, [exportData, selectedMonth]);
  const filterData = updated?.filter((item: any) =>
    checkedBoxes.includes(item?._id),
  );

  return (
    <>
      <div className="px-8">
        <div className="flex items-center justify-between gap-4">
          <Heading heading={"Payroll Management"} />
          <PermissionWrapper
            permissions={[PERMISSION.MANAGE_PAYROLL, PERMISSION.CREATE_PAYROLL]}
          >
            <div className="flex items-center gap-3">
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
          showCompany={true}
          permissions={[PERMISSION.MANAGE_PAYROLL, PERMISSION.CREATE_PAYROLL]}
          extraFilters={
            <>
              <div className="flex items-center shrink-0">
                <select
                  aria-label="Filter by vendor"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[150px] shrink-0"
                  value={selectedVendor}
                  disabled={loadingVendors || vendorLoadError}
                  onChange={(e) => setSelectedVendor(e.target.value)}
                >
                  <option value="">
                    {loadingVendors ? "Loading vendors..." : "All Vendors"}
                  </option>
                  {vendors.map((vendor) => (
                    <option key={vendor._id} value={vendor._id}>
                      {vendor.companyName}
                    </option>
                  ))}
                </select>
              </div>
              {vendorLoadError && (
                <span
                  role="alert"
                  className="self-center text-sm text-red-600 shrink-0"
                >
                  Unable to load vendors.
                </span>
              )}
              <div className="flex items-center shrink-0">
                <select
                  aria-label="Filter by payment method"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[150px] shrink-0"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="">All Payment Methods</option>
                  {StatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center shrink-0">
                <select
                  aria-label="Filter by payment status"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[150px] shrink-0"
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                >
                  <option value="">All Payment Statuses</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </>
          }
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
              showVendor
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
        <CustomPagination {...getPaginationProps(totalItems)} />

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
          title={"Payment Method"}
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
    </>
  );
};

export default Payroll;
