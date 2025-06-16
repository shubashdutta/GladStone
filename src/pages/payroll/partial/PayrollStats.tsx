import { usePayrollStats } from "../hook/usePayrollStats";
import PayrollChart from "./PayrollCharts";
import StatsCard from "./StatsCard";
import Heading from "../../../components/table/Heading";

import { DollarSign, CreditCard, Users } from "lucide-react";

const PayrollStats = () => {
  const { payrollStatsData } = usePayrollStats();
  const statsData = [
    {
      title: "Total Monthly Payroll",
      value: payrollStatsData?.totalNetSalary,
      subtitle: "Combined WPS + Cash payments",
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: "WPS Payments",
      value: payrollStatsData?.wps?.amount,
      subtitle: `${payrollStatsData?.wps?.percentage}% of total payroll`,
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      title: "Cash Payments",
      value: payrollStatsData?.cash?.amount,
      subtitle: `${payrollStatsData?.cash?.percentage}% of total payroll`,
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: "Employees Paid",
      value: payrollStatsData?.totalPaidEmployees,
      subtitle: "Active employees this month",
      icon: <Users className="h-4 w-4" />,
    },
  ];

  return (
    <>
      <div className="px-8 py-6 space-y-8">
        <Heading
          heading={`Payroll Stats for ${payrollStatsData?.monthLabel}`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>

        {/* Charts Section */}
        <PayrollChart data={payrollStatsData} />
      </div>
    </>
  );
};

export default PayrollStats;
