import moment from "moment";
import CustomDatePicker from "../../components/custom/datepicker/SelectStartDate";
import VatTable from "../../components/table/fininace/vat/VatTable";
import Heading from "../../components/table/Heading";
import { useEffect, useState } from "react";
import { formatDate } from "../../utils/date";
import { useGetAllVat } from "../../hooks/finance/vat.hook";
import { getValue } from "../../utils/object";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import { Outlet } from "react-router-dom";
import PATH from "../../constants/path";

const Vat = () => {
  const currentMonth = moment().format("YYYY-MM-DD");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const filter = {
    from: startDate ? formatDate(startDate) : currentMonth,
    to: endDate ? formatDate(endDate) : currentMonth,
  };

  const { data: filterVatData, refetch } = useGetAllVat(filter);
  useEffect(() => {
    refetch();
  }, [refetch, endDate]);
  const pages = [
    { name: "Income", path: `${PATH.income}` },
    { name: "Expenses", path: `${PATH.expenses}` },
    { name: "Profit/Loss", path: `${PATH.profitloss}` },
    { name: "VAT", path: `${PATH.vat}` },
  ];
  console.log({ filterVatData });
  return (
    <>
      <CustomPaginationTab pages={pages} />
      <Outlet />
      <div className="px-8">
        <div className="flex justify-between items-end pb-5">
          <Heading heading={"VAT"} />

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
        <div className=" overflow-x-auto">
          <div className=" min-w-max">
            <VatTable data={getValue(filterVatData, "result[0]")} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Vat;
