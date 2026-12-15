import { Outlet } from "react-router-dom";
import CustomPaginationTab from "../../components/tabs/CustomPaginationTab";
import PATH from "../../constants/path";

const pages = [
  { name: "Payment", path: PATH.payrollPayment },
  { name: "Reconciliation", path: PATH.payrollReconciliation },
];

const PayrollLayout = () => {
  return (
    <>
      <div className="px-8 pt-4">
        <CustomPaginationTab pages={pages} />
      </div>
      <Outlet />
    </>
  );
};

export default PayrollLayout;
