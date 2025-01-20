import { useEffect, useState } from "react";
import CommonFilter from "../../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../../components/table/BaseTable";
import Heading from "../../../components/table/Heading";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import { debounceApi } from "../../../utils/debounce";
import Pagination from "../../../components/pagination/CustomPagination";
import DeleteModal from "../../../components/modal/DeleteModal";
import PayRollTable from "../../../components/table/payroll/PayRollTable";
import {
  useDeletePayroll,
  useGetAllPayroll,
} from "../../../hooks/payroll/monthlyPayroll.hook";
import UpdatePayrollDataModal from "../../../components/modal/payroll/UpdatePayrollData";
import { useForm } from "react-hook-form";
import StatusChangeModal from "../../../components/modal/payroll/StatusChangeModal";
import { useNavigate } from "react-router-dom";
import PATH from "../../../constants/path";
import { PERMISSION } from "../../../config/permissions.config";
import { get } from "../../../api/client";

const CompanyPayroll = ({ details }: { details: any }) => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [updateVisible, setUpdateVisible] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [payrollData, setPayrollData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);

  const { data: allPayrollsData, isLoading: payrollLoading } = useGetAllPayroll(
    {
      limit: 100,
      page: currentPage,
      refetchData,
    }
  );

  const fetchSearchedPayrolls = async () => {
    const response = await get({
      url: `api/v1/payroll/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setPayrollData(getValue(response, "advanceSalaries"));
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
    if (searchQuery) {
      fetchSearchedPayrolls();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
  const methods = useForm();

  const navigate = useNavigate();

  const { mutateAsync: deleteIncome, isPending: isDeleting } =
    useDeletePayroll();

  const Header: TableHeader[] = [
    { title: "NAME" },
    { title: "WORKSTATION" },
    { title: "SALARY MONTH" },
    { title: "WORKING DAYS" },
    { title: "OVER TIME" },
    { title: "BASIC SALARY" },
    { title: "ALLOWANCE" },
    { title: "ABSENCE DAYS" },
    { title: "FINE" },
    { title: "ADVANCE" },
    { title: "PERDAY RATE" },
    { title: "NET SALARY" },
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
    { label: "NAME", key: "employee.name" },
    { label: "WORKSTATION", key: "workStation" },
    { label: "SALARY MONTH", key: "salaryMonth" },
    { label: "SALARY GENERATED MONTH", key: "generatedDate" },
    { label: "WORKING DAYS", key: "workingDays" },
    { label: "OVER TIME", key: "extraHours" },
    { label: "BASIC SALARY", key: "basicSalary" },
    { label: "ALLOWANCE", key: "allowance" },
    { label: "ABSENCE DAYS", key: "absenceDays" },
    { label: "FINE", key: "fine" },
    { label: "ADVANCE", key: "advanceSalary" },
    { label: "PERDAY RATE", key: "perDayRate" },
    { label: "NET SALARY", key: "netSalary" },
    { label: "STATUS", key: "status" },
  ];
  const exportData = allPayrollsData?.advanceSalaries?.results || [];

  const updated = exportData?.map((item: any) => {
    return {
      ...item,
      workingDays: item.workingDays - 2,
      perDayRate: item.basicSalary / item.workingDays,
    };
  });

  const filterData = updated?.filter((item: any) =>
    checkedBoxes.includes(item._id)
  );

  return (
    <>
      <div className="px-8">
        <Heading heading={"Payroll Management"} />
        <CommonFilter
          showSearch
          showCSV={true}
          updated={filterData}
          headers={exportHeaders}
          fileName={"Payroll Data"}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => {}}
          showButton={false}
          buttonName="Add Payroll"
          onSearchChange={onSearchChange}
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
          tableCheckedData={getValue(payrollData, "results", [])}
          tableData={
            <PayRollTable
              data={getValue(payrollData, "results", [])}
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
      </div>
    </>
  );
};

export default CompanyPayroll;
