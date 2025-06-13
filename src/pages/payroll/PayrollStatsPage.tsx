import Heading from "../../components/table/Heading";
import PayrollStats from "./partial/PayrollStats";

const PayrollStatsPage = () => {
  return (
    <div className="px-8">
      <Heading heading={"Payroll Stats"} />
      <PayrollStats />
    </div>
  );
};

export default PayrollStatsPage;
