import { useState } from "react";
import Button from "../../components/custom/Custombutton";
import ProfitLossTable from "../../components/table/fininace/ProfitLoss/ProfitLossTable";
import Heading from "../../components/table/Heading";
import { useGetAllProfitLoss } from "../../hooks/finance/profitLoss.hook";
import { formatDate } from "../../utils/date";
import CustomDatePicker from "../../components/custom/datepicker/SelectStartDate";
import moment from "moment";
import { getValue } from "../../utils/object";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";

const ProfitLoss = () => {
  const currentMonth = moment().format("YYYY-MM-DD");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const filter = {
    from: startDate ? formatDate(startDate) : currentMonth, // Empty string if no date selected
    to: endDate ? formatDate(endDate) : currentMonth, // Handle empty end date similarly
  };

  const { data: allProfitLossData } = useGetAllProfitLoss(filter);
  const pages = [
    { name: "Income", path: `${PATH.income}` },
    { name: "Expenses", path: `${PATH.expenses}` },
    { name: "Profit/Loss", path: `${PATH.profitloss}` },
    { name: "VAT", path: `${PATH.vat}` },
  ];
  console.log(allProfitLossData, "allProfitLossData");
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <div className="flex justify-between items-end pb-5">
          <Heading heading={"Profit & Loss"} />

          <div className="flex gap-5">
            <CustomDatePicker
              startDate={startDate}
              setStartDate={setStartDate}
              style="custom-datepicker-style"
              placeHolder="Start Date"
            />

            <CustomDatePicker
              startDate={endDate}
              setStartDate={setEndDate}
              style="custom-datepicker-style"
              placeHolder="End Date"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="border-2 rounded-xl border-secondaryText min-w-max text-center">
            <div className="flex flex-col gap-1 py-5">
              <h1 className="text-2xl font-semibold">GladStone Hospitality</h1>
              <p className="text-sm">
                Office 21, Al Babtain Building, Deira, Dubai .PO Box:14413
              </p>
              <p className="text-sm">Phone:+971-48356613</p>
              <span className="text-sm">info@gladstonehospitality.com</span>
              <h1 className="text-2xl font-semibold">
                Profit & Loss Statement
              </h1>
              <p className="font-medium text-lg">
                For the Period Ended 2024 July
              </p>
            </div>
            <div className="px-10 pb-5">
              <ProfitLossTable data={getValue(allProfitLossData, "result")} />
            </div>
          </div>
        </div>
        <div className="w-full flex justify-end py-5">
          <Button
            title="Download"
            styles="bg-primary text-white py-3 px-10 text-base rounded-xl"
          />
        </div>
      </div>
    </>
  );
};

export default ProfitLoss;
