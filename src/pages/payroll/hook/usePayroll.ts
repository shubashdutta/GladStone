// import { useState } from "react";
// import { useAuthContext } from "../../../hooks/contextConsumer.hook";
// import { formatDate } from "react-datepicker/dist/date_utils";
// import {
//   useGenerateMonthlyPayroll,
//   useGetAllPayroll,
// } from "../../../hooks/payroll/monthlyPayroll.hook";

// const {
//   globalClient,
//   globalWorkstation,
//   toDate,
//   formDate,
//   globalCompany,
//   setSelectedMonth,
//   selectedMonth,
// } = useAuthContext();
// const [clientId, setClientId] = useState<string>("");
// const [visible, setVisible] = useState(false);
// const [updateVisible, setUpdateVisible] = useState(false);
// const [updateStatus, setUpdateStatus] = useState(false);
// const [searchValue, setSearchValue] = useState("");
// const [searchQuery, setSearchQuery] = useState("");
// const [currentPage, setCurrentPage] = useState<number>(1);
// const [payrollData, setPayrollData] = useState([]);

// const [specificMonth, setSpecificMonth] = useState<boolean>(false);

// const toDateFormat = toDate && formatDate(toDate, "YYYY-MM-DD");
// const fromDateFormat = formDate && formatDate(formDate, "YYYY-MM-DD");
// const {
//   data: allPayrollsData,
//   isLoading: payrollLoading,
//   refetch: payrollRefetch,
// } = useGetAllPayroll({
//   limit: 100,
//   page: currentPage,
//   searchQuery: searchQuery,
//   filter: {
//     company: globalCompany,
//     client: globalClient,
//     workStation: globalWorkstation,
//     toDate: toDateFormat,
//     fromDate: fromDateFormat,
//   },
// });
// const { mutateAsync: generateMonthlyPayroll } = useGenerateMonthlyPayroll();

// const handlePayroll = () => {
//   generateMonthlyPayroll();
// };

// useEffect(() => {
//   if (!payrollLoading && allPayrollsData) {
//     setPayrollData(getValue(allPayrollsData, "advanceSalaries"));
//   }
// }, [allPayrollsData, payrollLoading]);

// useEffect(() => {
//   const debounceSearchUser = debounceApi(
//     () => setSearchQuery(searchValue),
//     1000
//   );
//   debounceSearchUser();

//   return () => {
//     debounceSearchUser.cancel();
//   };
// }, [searchValue]);

// useEffect(() => {
//   payrollRefetch();
// }, [
//   searchQuery,
//   globalClient,
//   globalWorkstation,
//   toDate,
//   formDate,
//   globalCompany,
// ]);
// const methods = useForm();

// const navigate = useNavigate();

// const { mutateAsync: deleteIncome, isPending: isDeleting } = useDeletePayroll();

// const Header: TableHeader[] = [
//   { title: "NAME" },
//   { title: "COMPANY" },
//   { title: "CLIENT" },
//   { title: "WORKSTATION" },
//   { title: "WORKING DAYS" },
//   { title: "DAILY WORKING HOURS" },
//   { title: "TOTAL WORKING HOURS" },
//   { title: "RATE PER DAY" },
//   { title: "SALARY MONTH" },
//   { title: "TOTAL WORKING DAYS" },
//   { title: "WORKING HOUR" },
//   { title: "GROSS SALARY" },
//   { title: "OVER TIME" },
//   { title: "BASIC SALARY" },
//   { title: "LEAVE DAYS" },
//   { title: "ALLOWANCE" },
//   { title: "ADVANCE" },
//   { title: "FINE" },
//   // { title: "PERDAY RATE" },

//   // { title: "WORKING HOURS" },
//   { title: "NET SALARY" },
//   { title: "PREPARED BY" },
//   { title: "STATUS" },
// ];

// const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
// const [masterChecked, setMasterChecked] = useState(false);

// const onCloseClick = () => {
//   setVisible(false);
//   setUpdateVisible(false);
//   setUpdateStatus(false);
// };

// const onDeleteClick = async (id: string) => {
//   setVisible(true);
//   setClientId(id);
// };

// const onEditClick = (id: string) => {
//   setUpdateVisible(true);
//   setClientId(id);
// };
// const onStatusClick = (id: string) => {
//   setUpdateStatus(true);
//   setClientId(id);
// };

// const onViewClick = (id: string) => {
//   navigate(`${PATH.payrollDetails}/${id}`);
// };

// const onSearchChange = (val: string) => {
//   setSearchValue(val);
// };

// const onDownloadClick = (link: string) => {
//   window.open(link, "_blank");
// };

// useEffect(() => {
//   const debounceSearchUser = debounceApi(
//     () => setSearchQuery(searchValue),
//     1000
//   );
//   debounceSearchUser();

//   return () => {
//     debounceSearchUser.cancel();
//   };
// }, [searchValue]);

// const onClientDelete = async () => {
//   try {
//     const response = await deleteIncome({
//       id: clientId,
//     });
//     showSuccessMessage(getValue(response, "message"));
//     setVisible(false);
//   } catch (error) {
//     showErrorMessage(getValue(error, "message"));
//   }
// };

// const handlePageChange = (data: any) => {
//   const currentPage = data.selected + 1;
//   setCurrentPage(currentPage);
// };
// const exportHeaders = [
//   { label: "NAME", key: "employee.name" },
//   { label: "COMPANY", key: "company.name" },
//   { label: "WORKING DAYS", key: "workingDays" },
//   { label: "DAILY WORKING HOURS", key: "workingHours" },
//   { label: "TOTAL WORKING HOURS", key: "totalWorkingHours" },
//   { label: "RATE PER DAY", key: "dailyRate" },
//   { label: "TOTAL WORKING DAYS", key: "totalWorkingDays" },
//   { label: "GROSS SALARY", key: "totalGrossSalary" },
//   { label: "OVER TIME", key: "overTimeAmount" },
//   { label: "BASIC SALARY", key: "basicSalary" },
//   { label: "SALARY MONTH", key: "salaryMonth" },
//   { label: "LEAVE DAYS", key: "leaveTaken" },
//   { label: "ALLOWANCE", key: "totalAllowanceAmount" },
//   { label: "ADVANCE", key: "advanceSalaryAmount" },
//   { label: "FINE", key: "fine" },
//   { label: "NET SALARY", key: "netSalary" },
//   { label: "PREPARED BY", key: "generatedBy" },
// ];

// const exportData = allPayrollsData?.payrolls?.results || [];

// const updated = exportData?.map((item: any) => {
//   return {
//     ...item,
//     workingDays: item.workingDays - 2,
//     perDayRate: item.basicSalary / item.workingDays,
//     totalWorkingDays: item.totalPresentDay,
//   };
// });

// useEffect(() => {
//   if (exportData[0]?.salaryMonth) {
//     setSelectedMonth(format(exportData[0]?.salaryMonth, "MMMM yyyy"));
//   }
// }, [exportData, selectedMonth]);
// const filterData = updated?.filter((item: any) =>
//   checkedBoxes.includes(item?._id)
// );
