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
  useGetAllExpensesCategory,
} from "../../hooks/finance/expenses.hook";
import { useGetAllCompanyBranch } from "../../hooks/company.hook";
import AddExpenseModal from "../../components/modal/finance/AddExpenseModal";
import UpdateExpensesModal from "../../components/modal/finance/UpdateExpenseModal";
import ExpensesTable from "../../components/table/fininace/income/ExpensesTable";
import { PERMISSION } from "../../config/permissions.config";
import { get } from "../../api/client";
import { exportToCSV } from "../../utils/export";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { formatDate } from "../../utils/date";

const PAYMENT_METHOD_OPTIONS = [
  { value: "cash", label: "Cash" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "card", label: "Card" },
  { value: "cheque", label: "Cheque" },
];

const Expenses = () => {
  const { formDate, toDate, setFormDate, setToDate } = useAuthContext();
  const [clientId, setClientId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [expenseData, setExpenseData] = useState([]);
  const [refetchData, setRefetchData] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [fromDateInput, setFromDateInput] = useState("");
  const [toDateInput, setToDateInput] = useState("");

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

  useEffect(() => {
    setFromDateInput(formDate ? formatDate(formDate, "YYYY-MM-DD") : "");
  }, [formDate]);

  useEffect(() => {
    setToDateInput(toDate ? formatDate(toDate, "YYYY-MM-DD") : "");
  }, [toDate]);

  const { data: categoriesResponse, isLoading: categoriesLoading } =
    useGetAllExpensesCategory({
      page: 1,
      limit: 100,
    });
  const categoryCandidate = Array.isArray(categoriesResponse)
    ? categoriesResponse
    : categoriesResponse?.categories ||
      categoriesResponse?.expenses ||
      categoriesResponse?.data?.categories ||
      categoriesResponse?.data?.expenses ||
      categoriesResponse?.data ||
      [];
  const categories = (
    Array.isArray(categoryCandidate) ? categoryCandidate : []
  ).filter((item: any) => !item?.isDeleted);

  const { data: branchesResponse, isLoading: branchesLoading } =
    useGetAllCompanyBranch({
      page: 1,
      limit: 100,
      refetchData: false,
    });
  const branches = branchesResponse?.companyBranches?.results ?? [];

  const fromDates = fromDateInput || defaultFromDate;
  const toDates = toDateInput || defaultToDate;
  const activeFilter = {
    fromDate: fromDates,
    toDate: toDates,
    ...(selectedCategory && { category: selectedCategory }),
    ...(selectedBranch && { companyBranch: selectedBranch }),
    ...(paymentMethod && { paymentMethod }),
  };

  const { data: allExpensesData, isLoading: expenseLoading } =
    useGetAllExpenses({
      limit: 10,
      page: currentPage,
      refetchData,
      filter: activeFilter,
    });

  const fetchSearchedEmployees = async () => {
    const filterQuery = `&filter=${encodeURIComponent(JSON.stringify(activeFilter))}`;
    const response = await get({
      url: `api/v1/finance/expense/search/?page=${currentPage}&limit=${10}&search=${searchQuery}${filterQuery}`,
    });

    setExpenseData(getValue(response, "expenses"));
  };

  useEffect(() => {
    if (!expenseLoading && allExpensesData && !searchQuery) {
      setExpenseData(getValue(allExpensesData, "expenses"));
    }
  }, [allExpensesData, expenseLoading, searchQuery]);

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
  }, [
    searchQuery,
    currentPage,
    selectedCategory,
    selectedBranch,
    paymentMethod,
    fromDates,
    toDates,
  ]);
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
    const filterQuery = encodeURIComponent(JSON.stringify(activeFilter));
    const data = await get({
      url: `api/v1/finance/expense?filter=${filterQuery}`,
    });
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
          extraFilters={
            <>
              <select
                aria-label="Filter by category"
                className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[150px] shrink-0 whitespace-nowrap"
                value={selectedCategory}
                disabled={categoriesLoading}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">
                  {categoriesLoading ? "Loading categories..." : "All Categories"}
                </option>
                {categories.map((cat: any) => (
                  <option key={cat._id || cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter by branch"
                className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[150px] shrink-0 whitespace-nowrap"
                value={selectedBranch}
                disabled={branchesLoading}
                onChange={(e) => {
                  setSelectedBranch(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">
                  {branchesLoading ? "Loading branches..." : "All Branches"}
                </option>
                {branches.map((branch: any) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.branchName}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  type="date"
                  aria-label="From date"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-36 shrink-0"
                  value={fromDateInput}
                  onChange={(e) => {
                    setFromDateInput(e.target.value);
                    setCurrentPage(1);
                  }}
                />
                <span className="text-xs text-gray-500 shrink-0">to</span>
                <input
                  type="date"
                  aria-label="To date"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-36 shrink-0"
                  value={toDateInput}
                  onChange={(e) => {
                    setToDateInput(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              <select
                aria-label="Filter by payment method"
                className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg p-1.5 w-[160px] shrink-0 whitespace-nowrap"
                value={paymentMethod}
                onChange={(e) => {
                  setPaymentMethod(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">All Payment Methods</option>
                {PAYMENT_METHOD_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {(selectedCategory ||
                selectedBranch ||
                paymentMethod ||
                fromDateInput ||
                toDateInput) && (
                <button
                  type="button"
                  className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 whitespace-nowrap shrink-0"
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedBranch("");
                    setPaymentMethod("");
                    setFromDateInput("");
                    setToDateInput("");
                    setFormDate(null);
                    setToDate(null);
                    setCurrentPage(1);
                  }}
                >
                  Clear filters
                </button>
              )}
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
          currentPage={currentPage}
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
