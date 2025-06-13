import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const pieData = [
  { name: "WPS Payments", value: 75, amount: 450000 },
  { name: "Cash Payments", value: 25, amount: 150000 },
];

const monthlyData = [
  { month: "Jan", wps: 380000, cash: 120000 },
  { month: "Feb", wps: 420000, cash: 140000 },
  { month: "Mar", wps: 390000, cash: 110000 },
  { month: "Apr", wps: 450000, cash: 150000 },
  { month: "May", wps: 460000, cash: 145000 },
  { month: "Jun", wps: 480000, cash: 160000 },
];

const COLORS = ["#7134BE", "#00ce97"];

const PayrollChart = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="">
        <CardHeader>
          <CardTitle>Payment Method Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Payment Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: number) => [
                  `AED ${value.toLocaleString()}`,
                  "",
                ]}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Legend />
              <Bar dataKey="wps" fill={COLORS[0]} name="WPS Payments" />
              <Bar dataKey="cash" fill={COLORS[1]} name="Cash Payments" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default PayrollChart;
