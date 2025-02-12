import {
  IVatDetail,
  IVatResult,
} from "../../../../interface/finance/vat.interface";

interface Props {
  data: IVatResult;
}
const VatTable: React.FC<Props> = ({ data }) => {
  return (
    <>
      <table className="w-full border  text-lg whitespace-nowrap">
        <thead className="  ">
          <tr className="bg-primary  ">
            <th className="text-white  font-medium border py-2 px-8  text-start">
              Date
            </th>
            <th className="text-white  font-medium border py-2 px-8 text-start">
              Inovice Number
            </th>
            <th className="text-white  font-medium border py-2 px-8 text-start">
              VAT Receivable
            </th>
            <th className="text-white  font-medium border py-2 px-8 text-start">
              VAT Payable
            </th>
            <th className="text-white  font-medium border py-2 px-8 text-start">
              Net VAT
            </th>
          </tr>
        </thead>
        <tbody>
          {/* {data?.vatReceivable?.map((receive: any, index: number) => (
            <> */}
          {data?.vatDetails?.map((payable: IVatDetail, index: number) => (
            <tr key={index}>
              <td className="border py-2 px-8">
                {payable?.date.split("T")[0]}
              </td>{" "}
              <td className="border py-2 px-8">{payable?.month}</td>
              <td className="border py-2 px-8">{payable?.receivableVat}</td>
              <td className="border py-2 px-8">{payable?.payableVat}</td>
              <td className=" border py-2 px-8"> {payable?.totalVat}</td>
            </tr>
          ))}
          {/* </>
          ))} */}

          <tr className="bg-tableColor">
            <td
              className=" font-semibold border py-2 px-8 text-center"
              colSpan={4}
            >
              Total VAT
            </td>

            <td className=" font-semibold border py-2 px-8">
              {data?.totalVatAmount}
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default VatTable;
