interface Props {
  data: any;
}
const VatTable: React.FC<Props> = () => {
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
          <tr>
            <td className="border py-2 px-8">12/July/2024</td>
            <td className="border py-2 px-8">29387980985523</td>
            <td className="border py-2 px-8">AED 500</td>
            <td className=" border py-2 px-8"></td>
            <td className="border py-2 px-8">AED 500</td>
          </tr>
          <tr className="bg-tableColor">
            <td
              className=" font-semibold border py-2 px-8 text-center"
              colSpan={4}
            >
              Total VAT
            </td>

            <td className=" font-semibold border py-2 px-8">AED 500</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default VatTable;
