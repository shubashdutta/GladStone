import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { IPayrollStatsPayrollsStats } from "../interface/payrollstats.interface";
import { usePayrollChartFilter } from "../hook/usePayrollChartFilter";
import { Calendar } from "@/components/ui/calendar";
import { ChevronDownIcon } from "lucide-react";

const COLORS = ["#7134BE", "#00ce97"];

interface IPayrollChartProps {
  data: IPayrollStatsPayrollsStats;
}

const PayrollChart: React.FC<IPayrollChartProps> = ({ data }) => {
  const {
    companyData,
    clientData,
    workstationData,
    globalClient,
    globalWorkstation,
    globalCompany,
    setGlobalClient,
    setGlobalWorkstation,
    setGlobalCompany,
    isOpen,
    setToDate,
    setIsOpen,
    toDate,
  } = usePayrollChartFilter();

  const pieData = [
    { name: "WPS Payments", value: parseInt(data?.wps?.percentage) || 0 },
    { name: "Cash Payments", value: parseInt(data?.cash?.percentage) || 0 },
  ];

  return (
    <div className="grid grid-cols-1  md:grid-cols-2 gap-6">
      {/* Chart Card */}
      <Card>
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

      {/* Dropdown Filters Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Filter by Client, Company & Workstation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6 py-2">
            {/* Company Select */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Select Month
              </label>

              <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between rounded-md border border-gray-300 bg-white/10 px-3 py-2 text-sm text-gray-700 shadow-sm hover:bg-gray-100"
                  >
                    {toDate ? toDate.toLocaleDateString() : "Select date"}
                    <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={toDate}
                    captionLayout="dropdown"
                    onSelect={(date) => {
                      setToDate(date);
                      setIsOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company</label>
              <Select
                value={globalCompany ?? ""}
                onValueChange={(value) => setGlobalCompany(value || null)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Company" />
                </SelectTrigger>
                <SelectContent>
                  {companyData.map((comp: { value: string; label: string }) => (
                    <SelectItem key={comp.value} value={comp.value}>
                      {comp.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* Client Select */}
            <div>
              <label className="block text-sm font-medium mb-1">Client</label>
              <Select
                value={globalClient ?? ""}
                onValueChange={(value) => setGlobalClient(value || null)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Client" />
                </SelectTrigger>
                <SelectContent>
                  {clientData.map(
                    (client: { value: string; label: string }) => (
                      <SelectItem key={client.value} value={client.value}>
                        {client.label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>
            {/* Workstation Select */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Workstation
              </label>
              <Select
                value={globalWorkstation ?? ""}
                onValueChange={(value) => setGlobalWorkstation(value || null)}
                disabled={!globalClient}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      globalClient
                        ? "Select Workstation"
                        : "Select client first"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {workstationData.map(
                    (work: { value: string; label: string }) => (
                      <SelectItem key={work.value} value={work.value}>
                        {work.label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PayrollChart;
