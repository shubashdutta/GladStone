import { getValue } from "../../../../utils/object";

interface Props {
  data: any;
}
const ProfitLossTable: React.FC<Props> = ({ data }) => {
  console.log(data, "profit and lose");
  return (
    <>
      <div className="flex flex-col gap-10 ">
        <table className="border-2 border-primary w-full ">
          <tbody>
            {/*Heading */}
            <tr>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                Income
              </td>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                Sub Total
              </td>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                {" "}
                Grand Total
              </td>
            </tr>
            {/* <tr>
                <td className="text-lg border-2 border-primary  pl-5 pr-20 text-start text-secondaryText">
                  Sales
                </td>
                <td className="text-lg border-2 border-primary  pl-5 pr-20 text-start text-secondaryText">
                  AED 12,000
                </td>
              </tr> */}
            <tr>
              <td
                className="text-lg border-2 border-primary  pl-5 pr-20 text-start font-semibold"
                colSpan={2}
              >
                Total Income
              </td>
              <td className="text-lg border-2 border-primary  pl-2 text-start font-semibold">
                AED {getValue(data, "incomes")}
              </td>
            </tr>
            <tr className="">
              <td className="py-3"></td>
            </tr>

            <tr>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                Expenses
              </td>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                Sub Total
              </td>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                {" "}
                Grand Total
              </td>
            </tr>
            {/* <tr>
                <td className="text-lg border-2 border-primary  pl-5 pr-20 text-start text-secondaryText">
                  Advertising
                </td>
                <td className="text-lg border-2 border-primary  pl-5 pr-20 text-start text-secondaryText">
                  AED 1000
                </td>
              </tr> */}
            <tr>
              <td
                className="text-lg border-2 border-primary  pl-5 pr-20 text-start font-semibold"
                colSpan={2}
              >
                Total Income
              </td>
              <td className="text-lg border-2 border-primary  pl-2 text-start font-semibold">
                AED {getValue(data, "expenses")}
              </td>
            </tr>
            <tr>
              <td className="py-3"></td>
            </tr>
            <tr>
              <td
                className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold"
                colSpan={2}
              >
                Profit (P/L)
              </td>
              <td className="text-lg border-2 border-primary text-medium pl-5 pr-20 text-start font-bold">
                AED {getValue(data, "incomes") - getValue(data, "expenses")}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ProfitLossTable;
