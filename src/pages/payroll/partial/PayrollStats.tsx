import PayrollChart from "./PayrollCharts";
import StatsCard from "./StatsCard";

import { DollarSign, CreditCard, Users, TrendingUp } from "lucide-react";

const PayrollStats = () => {
  const statsData = [
    {
      title: "Total Monthly Payroll",
      value: "AED 600,000",
      subtitle: "Combined WPS + Cash payments",
      icon: <DollarSign className="h-4 w-4" />,
      trend: { value: "12%", isPositive: true },
    },
    {
      title: "WPS Payments",
      value: "AED 450,000",
      subtitle: "75% of total payroll",
      icon: <CreditCard className="h-4 w-4" />,
      trend: { value: "8%", isPositive: true },
    },
    {
      title: "Cash Payments",
      value: "AED 150,000",
      subtitle: "25% of total payroll",
      icon: <DollarSign className="h-4 w-4" />,
      trend: { value: "5%", isPositive: false },
    },
    {
      title: "Employees Paid",
      value: "145",
      subtitle: "Active employees this month",
      icon: <Users className="h-4 w-4" />,
      trend: { value: "3", isPositive: true },
    },
  ];

  const complianceData = [
    {
      title: "WPS Compliance Rate",
      value: "98.5%",
      subtitle: "On-time WPS submissions",
      icon: <TrendingUp className="h-4 w-4" />,
      trend: { value: "2.1%", isPositive: true },
    },
    {
      title: "Average Processing Time",
      value: "2.3 days",
      subtitle: "WPS to bank transfer",
      icon: <CreditCard className="h-4 w-4" />,
    },
  ];

  return (
    <div className="px-8 py-6 space-y-8">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Charts Section */}
      <PayrollChart />

      {/* Compliance Stats */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Compliance & Processing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complianceData.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
              trend={stat.trend}
            />
          ))}

          {/* Payment Method Breakdown Card */}
          <div className="bg-primary text-white p-6 rounded-lg border">
            <h3 className="text-sm font-medium  mb-4">Payment Methods</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm ">WPS Bank Transfer</span>
                <span className="text-sm font-semibold">109 employees</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm ">Cash Payment</span>
                <span className="text-sm font-semibold">36 employees</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium ">Total</span>
                  <span className="text-sm font-bold">145 employees</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollStats;
