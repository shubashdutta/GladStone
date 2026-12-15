import { useEffect, useState } from "react";
import SideBar from "../components/commons/Sidebar/Sidebar";
import Navbar from "../components/commons/navbar/Navbar";
import Main from "./Main";
import { Navigate, Route, Routes } from "react-router-dom";
import PATH from "../constants/path";
import AttendanceCalendar from "../pages/attendence/partial/AttendanceCalendar";
import Company from "../pages/company/Company";
import Client from "../pages/company/Client";
import Vendor from "../pages/company/Vendor";
import Dashboard from "../pages/dashboard/Dashboard";
import Settings from "../pages/settings/Settings";
import EmployeeDetails from "../components/employees/detials/EmployeeDetails";
import Jobs from "../pages/resources/Jobs";
import Tasks from "../pages/task/Tasks";
import Others from "../pages/others/Others";
import PayRoll from "../pages/payroll/PayRoll";
import PayrollLayout from "../pages/payroll/PayrollLayout";
import WpsReconciliation from "../pages/payroll/WpsReconciliation";
import Departments from "../pages/resources/Departments";
import Shifts from "../pages/overtime/Shifts";
import EmployeeAttendance from "../pages/attendence/Attendencepage";
import Tawjeeh from "../pages/resources/Tawjeeh";
import WorkStation from "../pages/company/workstation";
import Employee from "../pages/employees/Employees";
import AddEmployee from "../pages/employees/AddEmployee";
import MedicalApproval from "../pages/legalprocess/MedicalApproval";
import MedicalInsurance from "../pages/legalprocess/MedicalInsurance";
import WorkPermit from "../pages/legalprocess/WorkPermit";
import EditEmployee from "../pages/employees/EditEmployee";
import Visa from "../pages/legalprocess/Visa";
import Branch from "../pages/company/CompanyBranch";
import ClientBranch from "../pages/company/ClinetBranch";
import Role from "../pages/roles/Role";
import Staff from "../pages/staff/Staff";
import CompanyDetails from "../pages/company/detials/CompanyDetails";
import JobDetails from "../pages/company/detials/JobDetails";
import VendorDetails from "../pages/company/detials/VendorDetails";
import ClientDetails from "../pages/company/detials/ClientDetails";
import MedicalInsuranceDetails from "../pages/legalprocess/details/MedicalInsuranceDetails";
import MedicalApprovalDetails from "../pages/legalprocess/details/MedicalApprovalDetails";
import WorkPermitDetails from "../pages/legalprocess/details/WorkPermitDetails";
import VisaDetails from "../pages/legalprocess/details/VisaDetails";
import TaskDetails from "../pages/task/TaskDetails";
import LeaveRequest from "../pages/leave/LeaveRequest";
import LeaveHistory from "../pages/leave/LeaveHistory";
import ManageLeave from "../pages/leave/ManageLeave";
import Income from "../pages/finance/Income";
import Expenses from "../pages/finance/Expenses";
import Vat from "../pages/finance/Vat";
import ProfitLoss from "../pages/finance/ProfitLoss";
import AdvanceSalaryRequest from "../pages/payroll/AdvanceSalaryRequest";
import AccountSettings from "../pages/settings/AccountSettings";
import AddRoles from "../pages/roles/AddRoles";
import UpdateRoles from "../pages/roles/UpdateRoles";
import { useGetAllProfile } from "../hooks/user.hook";
import { checkIfEmpty } from "../utils/validation";
import { useAuthContext } from "../hooks/contextConsumer.hook";
import { getValue } from "../utils/object";
import IncomeDetails from "../pages/finance/Details/IncomeDetails";
import ExpensesDetails from "../pages/finance/Details/ExpensesDetails";
import PayrollDetails from "../pages/payroll/PayrollDetails";
import LeaveRequestDetails from "../pages/leave/LeaveRequestDetails";
import ApprovedAndRejectedSalaryRequest from "../pages/payroll/ApprovedRejectedSalary";
import CompanyBranchDetails from "../pages/company/detials/CompanyBranchDetails";
import ClientBranchDetails from "../pages/company/detials/ClientBranchDetails";
import ChangePassword from "../pages/settings/ChangePassword";
import ChangePasswordAccount from "../pages/settings/ChangePasswordAccount";
import PasswordBank from "../pages/passwordBank/PasswordBank";
import WorkstationEmployeeDetails from "../components/table/resources/WorkstationEmployeeDetails";
import LeaveEmployeeList from "../pages/leave/LeaveEmployeeList";
import VisaApproved from "../pages/legalprocess/VisaApproved";
import ClientEmployee from "../pages/company/ClientEmployee";
import VisaRejected from "../pages/legalprocess/VisaRejected";
import LeaveRequestApproved from "../pages/leave/LeaveRequestApproved";
import LeaveRequestRejected from "../pages/leave/LeaveReqestRejected";
import Overtime from "../pages/overtime/Overtime";
import Supervisor from "../pages/staff/Supervisor";
import Fine from "../pages/overtime/Fine";
import PayrollStatsPage from "@/pages/payroll/PayrollStatsPage";
import BranchPage from "@/components/Branches/BranchPage";
import CategoryPage from "@/components/category/CategoryPage";
import SettlementPage from "@/components/settlement/SettlementPage";
import VendorBranch from "@/pages/company/VendorBranch";
import VendorBranchDetails from "@/pages/company/VendorBranchDetails";
import VendorPayment from "@/pages/company/VendorPayment";
import VendorPaymentDetails from "@/pages/company/VendorPaymentDetails";
import EmloyeeCompany from "@/components/employees/emloyessCompanys/EmloyeeCompany";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: profileDetails } = useGetAllProfile();
  const { setUserProfile } = useAuthContext();

  useEffect(() => {
    if (!checkIfEmpty(profileDetails)) {
      setUserProfile(getValue(profileDetails, "user"));
    }
  }, [profileDetails, setUserProfile]);

  return (
    <>
      <div className="">
        <div className="flex min-h-[100dvh] max-h-screen overflow-hidden font-inter">
          <SideBar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
          <div className="overflow-y-scroll overflow-hidden w-full ">
            <Navbar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />

            <Main>
              <Routes>
                <Route
                  path={PATH.attendancecalendar}
                  element={<AttendanceCalendar />}
                />
                <Route path={PATH.company} element={<Company />} />
                <Route
                  path={`${PATH.companydetails}/:id`}
                  element={<CompanyDetails />}
                />
                <Route
                  path={`${PATH.companyBranchDetails}/:id`}
                  element={<CompanyBranchDetails />}
                />

                <Route
                  path={`${PATH.clientdetails}/:id`}
                  element={<ClientDetails />}
                />
                <Route
                  path={`${PATH.clientBranchDetails}/:id`}
                  element={<ClientBranchDetails />}
                />

                <Route
                  path={`${PATH.vendordetails}/:id`}
                  element={<VendorDetails />}
                />
                <Route
                  path={`${PATH.jobdetails}/:id`}
                  element={<JobDetails />}
                />

                <Route
                  path={`${PATH.visaDetails}/:id`}
                  element={<VisaDetails />}
                />
                <Route
                  path={`${PATH.workPermitDetails}/:id`}
                  element={<WorkPermitDetails />}
                />
                <Route
                  path={`${PATH.medicalApprovalDetails}/:id`}
                  element={<MedicalApprovalDetails />}
                />
                <Route
                  path={`${PATH.medicalInsuranceDetails}/:id`}
                  element={<MedicalInsuranceDetails />}
                />

                <Route path={PATH.companyBranch} element={<Branch />} />
                <Route path={PATH.branches} element={<BranchPage />} />
                {/* New Page */}
                <Route path={PATH.category} element={<CategoryPage />} />
                <Route path={PATH.settlement} element={<SettlementPage />} />
                <Route path={PATH.client} element={<Client />} />
                <Route path={PATH.clientBranch} element={<ClientBranch />} />
                <Route path={PATH.vendor} element={<Vendor />} />
                <Route path={PATH.vendorBranch} element={<VendorBranch />} />
                <Route
                  path={`${PATH.vendorBranchDetails}/:id`}
                  element={<VendorBranchDetails />}
                />
                <Route path={PATH.vendorPayment} element={<VendorPayment />} />

                <Route
                  path={PATH.employeeCompany}
                  element={<EmloyeeCompany />}
                />
                <Route
                  path={`${PATH.vendorPaymentDetails}/:id`}
                  element={<VendorPaymentDetails />}
                />
                <Route path={PATH.dashboard} element={<Dashboard />} />
                <Route path={PATH.settings} element={<Settings />} />
                <Route path={PATH.employees} element={<Employee />} />
                <Route
                  path={`${PATH.employeedetail}/:id`}
                  element={<EmployeeDetails />}
                />
                <Route
                  path={PATH.attendence}
                  element={<EmployeeAttendance />}
                />
                <Route path={PATH.tawjeeh} element={<Tawjeeh />} />
                <Route path={PATH.joblist} element={<Jobs />} />
                <Route path={PATH.tasks} element={<Tasks />} />
                <Route
                  path={`${PATH.tasksDetails}/:id`}
                  element={<TaskDetails />}
                />

                <Route path={PATH.addEmployee} element={<AddEmployee />} />
                <Route
                  path={`${PATH.updateEmployee}/:id`}
                  element={<EditEmployee />}
                />
                <Route path={PATH.workstation} element={<WorkStation />} />
                <Route
                  path={`${PATH.workstationEmployee}/:id`}
                  element={<WorkstationEmployeeDetails />}
                />

                <Route path={PATH.role} element={<Role />} />
                <Route path={`${PATH.addRoles}`} element={<AddRoles />} />
                <Route
                  path={`${PATH.updateRoles}/:id`}
                  element={<UpdateRoles />}
                />
                <Route path={PATH.overtime} element={<Overtime />} />
                <Route path={PATH.fine} element={<Fine />} />
                <Route path={PATH.staff} element={<Staff />} />
                <Route path={PATH.supervisor} element={<Supervisor />} />
                <Route path={PATH.others} element={<Others />} />
                <Route path={PATH.visa} element={<Visa />} />
                <Route path={PATH.visaApprove} element={<VisaApproved />} />
                <Route path={PATH.visaRejected} element={<VisaRejected />} />
                <Route
                  path={PATH.medicalApproval}
                  element={<MedicalApproval />}
                />
                <Route
                  path={PATH.medicalInsurance}
                  element={<MedicalInsurance />}
                />
                <Route path={PATH.workPermit} element={<WorkPermit />} />

                <Route path={PATH.payroll} element={<PayrollLayout />}>
                  <Route
                    index
                    element={<Navigate to={PATH.payrollPayment} replace />}
                  />
                  <Route path="payment" element={<PayRoll />} />
                  <Route
                    path="reconciliation"
                    element={<WpsReconciliation />}
                  />
                </Route>
                <Route
                  path={`${PATH.payrollDetails}/:id`}
                  element={<PayrollDetails />}
                />
                <Route
                  path={PATH.advanceSalaryRequest}
                  element={<AdvanceSalaryRequest />}
                />
                <Route
                  path={PATH.approvedRejectedSalaryRequest}
                  element={<ApprovedAndRejectedSalaryRequest />}
                />
                {/* <Route path={PATH.manualSalary} element={<ManualSalary />} /> */}

                <Route path={PATH.department} element={<Departments />} />
                <Route path={PATH.shift} element={<Shifts />} />

                <Route path={PATH.leaveRequest} element={<LeaveRequest />} />
                <Route
                  path={PATH.leaveRequestApproved}
                  element={<LeaveRequestApproved />}
                />
                <Route
                  path={PATH.leaveRequestRejected}
                  element={<LeaveRequestRejected />}
                />
                <Route path={PATH.leaveHistory} element={<LeaveHistory />} />
                <Route path={PATH.manageLeave} element={<ManageLeave />} />
                <Route
                  path={PATH.leaveEmployeelist}
                  element={<LeaveEmployeeList />}
                />
                <Route
                  path={`${PATH.leaverequestdetails}/:id`}
                  element={<LeaveRequestDetails />}
                />

                <Route path={PATH.income} element={<Income />} />
                <Route
                  path={`${PATH.incomeDetails}/:id`}
                  element={<IncomeDetails />}
                />
                <Route
                  path={`${PATH.expenseDetails}/:id`}
                  element={<ExpensesDetails />}
                />
                <Route path={PATH.expenses} element={<Expenses />} />
                <Route path={PATH.profitloss} element={<ProfitLoss />} />
                <Route path={PATH.vat} element={<Vat />} />
                <Route path={PATH.passwordBank} element={<PasswordBank />} />

                <Route
                  path={PATH.accountSettings}
                  element={<AccountSettings />}
                />
                <Route
                  path={PATH.changePassword}
                  element={<ChangePassword />}
                />
                <Route
                  path={PATH.changePasswordAccount}
                  element={<ChangePasswordAccount />}
                />
                <Route
                  path={`${PATH.clientEmployee}/:id`}
                  element={<ClientEmployee />}
                />
                <Route
                  path={PATH.payrollStats}
                  element={<PayrollStatsPage />}
                />
              </Routes>
            </Main>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;

// const Layout = () => {
//   const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
//   const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(true);

//   useEffect(() => {
//     localStorage.setItem("sidebar-expanded", String(sidebarExpanded));
//   }, [sidebarExpanded]);

//   return (
//     <div className="relative flex min-h-[100dvh] h-screen overflow-hidden font-inter bg-slate-50">
//       <SideBar
//         setSidebarOpen={setSidebarOpen}
//         sidebarOpen={sidebarOpen}
//         sidebarExpanded={sidebarExpanded}
//         setSidebarExpanded={setSidebarExpanded}
//       />

//       {/* Visible desktop toggle button right next to the sidebar */}

//       <div className="flex flex-col flex-1 min-w-0 h-full overflow-y-auto overflow-x-hidden">
//         <Navbar
//           setSidebarOpen={setSidebarOpen}
//           sidebarOpen={sidebarOpen}
//           sidebarExpanded={sidebarExpanded}
//           setSidebarExpanded={setSidebarExpanded}
//         />

//         <Main>
//           <Routes>
//             <Route path={PATH.dashboard} element={<Dashboard />} />
//             <Route path={PATH.branches} element={<BranchPage />} />
//             {/* Keep your remaining existing <Route /> entries here */}
//           </Routes>
//         </Main>
//       </div>
//     </div>
//   );
// };

// export default Layout;
