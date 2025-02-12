import { useEffect, useState } from "react";
import CommonFilter from "../../components/filter/CommonFilter";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import Heading from "../../components/table/Heading";
import { getValue } from "../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { debounceApi } from "../../utils/debounce";
import Pagination from "../../components/pagination/CustomPagination";
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import {
  useDeleteIncome,
  useGetAllIncome,
} from "../../hooks/finance/income.hook";
import DeleteModal from "../../components/modal/DeleteModal";
import IncomeTable from "./table/IncomeTable";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import StatusChangeModal from "./modal/StatusChangeModal";

const Income = () => {
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [incomeData, setIncomeData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);

  const { data: allIncomesData, isLoading: incomeLoading } = useGetAllIncome({
    limit: 10,
    page: currentPage,
    refetchData,
  });
  const onStatusClick = (id: string) => {
    setUpdateStatus(true);
    setClientId(id);
  };

  const fetchSearchedEmployees = async () => {
    const response = await get({
      url: `api/v1/finance/income/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setIncomeData(getValue(response, "incomes"));
  };

  useEffect(() => {
    if (!incomeLoading && allIncomesData) {
      setIncomeData(getValue(allIncomesData, "incomes"));
    }
  }, [allIncomesData, incomeLoading]);

  useEffect(() => {
    const debounceSearchUser = debounceApi(
      () => setSearchQuery(searchValue),
      500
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

  const { mutateAsync: deleteIncome, isPending: isDeleting } =
    useDeleteIncome();

  const Header: TableHeader[] = [
    { title: "CLIENT" },
    { title: "DESCRIPTION" },
    { title: "INVOICE NUMBER" },
    { title: "TRANSACTION DATE " },
    { title: "AMOUNT " },
    { title: "MONTHLY PAY AMOUNT " },
    { title: "VAT AMOUNT " },
    { title: "TOTAL AMOUNT " },
    { title: "STATUS " },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/finance/income` });
    exportToCSV(getValue(data, "incomes.results"), "Incomes Data");
  };

  const onCloseClick = () => {
    setVisible(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };

  const onViewClick = (id: string) => {
    navigate(`${PATH.incomeDetails}/${id}`);
  };

  const onDownloadClick = (link: string) => {
    window.open(link, "_blank");
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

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

  const pages = [
    { name: "Income", path: `${PATH.income}` },
    { name: "Expenses", path: `${PATH.expenses}` },
    { name: "Profit/Loss", path: `${PATH.profitloss}` },
    { name: "VAT", path: `${PATH.vat}` },
  ];

  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <Heading heading={"Income"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={() => {}}
          showButton={false}
          buttonName="Add Leave"
          onSearchChange={onSearchChange}
          permissions={[PERMISSION.MANAGE_FINANCE, PERMISSION.CREATE_FINANCE]}
        />
        <BaseTable
          showCheckBox={true}
          showOrder={true}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(incomeData, "results", [])}
          tableData={
            <IncomeTable
              data={getValue(incomeData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onDownLoad={onDownloadClick}
              onView={onViewClick}
              onStatusClick={onStatusClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={incomeData && getValue(incomeData, "totalPages")}
        />
        <DeleteModal
          visible={visible}
          onClose={onCloseClick}
          setVisible={setVisible}
          isPending={isDeleting}
          handleDelete={onClientDelete}
          title="Delete Income"
        />
        <StatusChangeModal
          visible={updateStatus}
          onClose={onCloseClick}
          setVisible={setUpdateStatus}
          title={"Change Status"}
          id={clientId}
        />
      </div>
    </>
  );
};

export default Income;
