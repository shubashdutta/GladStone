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
import PATH from "../../constants/path";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet, useNavigate } from "react-router-dom";
import {
  useDeleteExpenses,
  useGetAllExpenses,
} from "../../hooks/finance/expenses.hook";
import AddExpenseModal from "../../components/modal/finance/AddExpenseModal";
import UpdateExpensesModal from "../../components/modal/finance/UpdateExpenseModal";
import ExpensesTable from "../../components/table/fininace/income/ExpensesTable";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import { useAuthContext } from "../../hooks/contextConsumer.hook";

const Expenses = () => {
  const { formDate, toDate } = useAuthContext();
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [expenseData, setExpenseData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const getDefaultDateRange = () => {
    const currentYear = new Date().getFullYear();
    const startDate = `${currentYear}-01-01`;
    const endDate = `${currentYear}-12-30`;

    return {
      defaultFromDate: startDate,
      defaultToDate: endDate,
    };
  };
  const { defaultFromDate, defaultToDate } = getDefaultDateRange();

  const fromDates = formDate || defaultFromDate;
  const toDates = toDate || defaultToDate;
  const { data: allExpensesData, isLoading: expenseLoading } =
    useGetAllExpenses({
      limit: 10,
      page: currentPage,
      refetchData,
      filter: {
        fromDate: fromDates,
        toDate: toDates,
      },
    });

  const fetchSearchedEmployees = async () => {
    const response = await get({
      url: `api/v1/finance/expense/search/?page=${currentPage}&limit=${10}&search=${searchQuery}`,
    });

    setExpenseData(getValue(response, "expenses"));
  };

  useEffect(() => {
    if (!expenseLoading && allExpensesData) {
      setExpenseData(getValue(allExpensesData, "expenses"));
    }
  }, [allExpensesData, expenseLoading]);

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
    if (searchQuery) {
      fetchSearchedEmployees();
    } else {
      setRefetchData((prev) => !prev);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
  const navigate = useNavigate();

  const { mutateAsync: deleteExpenses, isPending: isDeleting } =
    useDeleteExpenses();

  const methods = useForm();

  const Header: TableHeader[] = [
    { title: "CATEGORY" },
    { title: "DESCRIPTION" },
    { title: "VENDOR" },
    { title: "INVOICE NUMBER" },
    { title: "EXPENSES DATE" },
    { title: "AMOUNT" },
    { title: "VAT AMOUNT" },
    { title: "TOTAL AMOUNT" },
  ];

  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);

  const onExport = async () => {
    const data = await get({ url: `api/v1/finance/expense` });
    exportToCSV(getValue(data, "expenses.results"), "Expenses Data");
  };

  const onCloseClick = () => {
    setVisible(false);
    setModalVisible(false);
    setUpdateModal(false);
  };
  const onDeleteClick = async (id: string) => {
    setVisible(true);
    setClientId(id);
  };
  const onAddBtnClick = () => {
    setModalVisible(true);
  };
  const onEditClick = (id: string) => {
    setClientId(id);
    setUpdateModal(true);
  };
  const onViewClick = (id: string) => {
    navigate(`${PATH.expenseDetails}/${id}`);
  };

  const onSearchChange = (val: string) => {
    setSearchValue(val);
  };

  const onClientDelete = async () => {
    try {
      const response = await deleteExpenses({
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
        <Heading heading={"Expenses"} />
        <CommonFilter
          showSearch
          showExportButton
          onExportButton={onExport}
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add Expenses"
          onSearchChange={onSearchChange}
          showDuration={true}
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
          tableCheckedData={getValue(expenseData, "results", [])}
          tableData={
            <ExpensesTable
              data={getValue(expenseData, "results", [])}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
        <Pagination
          handlePageChange={handlePageChange}
          total={expenseData && getValue(expenseData, "totalPages")}
        />
      </div>
      <DeleteModal
        visible={visible}
        onClose={onCloseClick}
        setVisible={setVisible}
        isPending={isDeleting}
        handleDelete={onClientDelete}
        title="Delete Expenses"
      />
      <AddExpenseModal
        visible={modalVisible}
        onClose={onCloseClick}
        setVisible={setModalVisible}
        title={"Add Expenses"}
      />
      <UpdateExpensesModal
        visible={updateModal}
        onClose={onCloseClick}
        setVisible={setUpdateModal}
        title={"Update Expenses"}
        id={clientId}
        methods={methods}
      />
    </>
  );
};

export default Expenses;
