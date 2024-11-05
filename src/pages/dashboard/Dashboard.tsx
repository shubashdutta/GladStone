import WeatherDisplay from "../../components/dashboard/frontpage/WeatherDisplay";
import Companies from "../../components/dashboard/frontpage/Companies";
import ResourceOverview from "../../components/dashboard/frontpage/ResourceOverview";
import Reminder from "../../components/dashboard/frontpage/Reminder";
import {
  useGetDashboardDetails,
  useGetReminderDetails,
} from "../../hooks/dashboard.hook";
import { getValue } from "../../utils/object";
import CustomDashBoardCard from "../../components/dashboard/cards/EmployeeCard";
import { getMonthDay } from "../../utils/date";
import LineChart from "../../components/chart/LineChart";

const Dashboard = () => {
  const { data: dashboardDetails } = useGetDashboardDetails();
  const { data: reminderDetails } = useGetReminderDetails();

  console.log({ reminderDetails });

  const storeChartsData: any = [];

  dashboardDetails &&
    getValue(dashboardDetails, "dashboard.incomeChart").map((item: any) => {
      const formatTourType = {
        name: getMonthDay(item.month),
        value: item.amount,
      };
      storeChartsData.push(formatTourType);
    });

  return (
    <div className=" px-3 md:px-8  pt-5 ">
      <div className="flex justify-between items-center">
        <h1 className="text-xs md:text-xl text-primary font-semibold ">
          Analytics Overview
        </h1>
        <div className="flex items-center gap-3">
          {/* <button
            onClick={() => {
              setCreateModalOpen(true);
            }}
            className="bg-primary p-2 md:p-3 text-xs md:text-base text-white rounded-md whitespace-nowrap"
          >
            + Create
          </button> */}
          {/* <Create isOpen={CreateModalOpen} setIsOpen={setCreateModalOpen} /> */}
          {/* <select className="p-2 text-xs md:text-base md:p-3 bg-surface border rounded-md">
            <option value="">Last 30 Days</option>
          </select> */}
        </div>
      </div>
      <div className="xl:flex justify-between gap-5 py-5">
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 w-full  gap-5 pb-5 h-fit">
            <CustomDashBoardCard
              title="Total Employees"
              titleCount={getValue(dashboardDetails, "dashboard.employeeCount")}
              show={false}
            />
            <CustomDashBoardCard
              title="Active EMployees"
              titleCount={
                "AED" +
                " " +
                getValue(dashboardDetails, "dashboard.totalIncome")
              }
              show={false}
            />
            <CustomDashBoardCard
              title="Total Expenses"
              titleCount={
                "AED" +
                " " +
                getValue(dashboardDetails, "dashboard.totalExpense")
              }
              show={false}
            />
            <CustomDashBoardCard
              title="Absent Employee"
              titleCount={getValue(
                dashboardDetails,
                "dashboard.absentEmployeeCount"
              )}
              show={false}
            />
          </div>
          <div className=" pb-5">
            <div className="text-white bg-none h-[50vh] text-center text-3xl border p-5 rounded-md">
              <LineChart data={storeChartsData || []} />
            </div>
            <div>
              <Reminder />
            </div>
          </div>
        </div>
        <div className="flex flex-col  justify-center h-fit gap-2">
          <div className="shadow border  rounded-2xl  flex justify-center items-center py-10 px-10 w-full">
            <WeatherDisplay />
          </div>
          <div className="shadow border rounded-2xl   w-full">
            <Companies
              companyDetails={getValue(dashboardDetails, "dashboard.companies")}
            />
          </div>
          <div className="shadow border rounded-2xl    w-full">
            <ResourceOverview />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
