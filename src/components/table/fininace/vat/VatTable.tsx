interface Props {
  data: any;
  result: any;
}
const VatTable: React.FC<Props> = ({ data }) => {
  console.log({ vatdata: data });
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
          {data?.vatPayable?.map((payable: any, index: number) => (
            <tr key={index}>
              <td className="border py-2 px-8">{payable?.createdAt} </td>
              <td className="border py-2 px-8">{payable?.invoice}</td>
              <td className="border py-2 px-8">{payable?.vatAmount}</td>
              <td className=" border py-2 px-8"></td>
              <td className="border py-2 px-8">{payable?.vatAmount}</td>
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

            <td className=" font-semibold border py-2 px-8">AED 500</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default VatTable;
