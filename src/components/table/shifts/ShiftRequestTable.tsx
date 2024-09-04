
import { useState } from "react";
import BaseTable,{TableHeader} from "../BaseTable";
import { shiftchangerequest } from "../../../constants/TableData";
import TableHeading from "../Heading";
import ShiftRequestList from "./ShiftRequestList";



 

const Header: TableHeader[] = [
  { title: "EMPLOYEE NAME" },
  { title: "EMPLOYEE ID" },
  { title:"CURRENT SHIFT"},
  { title: "DESIRED SHIFT" },
  { title: "START DATE" },
  { title: "WORKSTATION" },
  { title: "STATUS" },
  


  
];

const ShiftRequestTable=() => {
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState(false);
  const handleChange = (e: any) => {
    const { id, checked } = e.target;

    if (id === 'master') {
      setMasterChecked(checked);

      if (checked) {
        const allCheckboxIds = shiftchangerequest.map((data) => data.id);
        setCheckedBoxes(allCheckboxIds);
      } else {
        setCheckedBoxes([]);
      }
    } else {
      const updatedCheckedBoxes = checked
        ? [...checkedBoxes, id]
        : checkedBoxes.filter((boxId) => boxId !== id);

      setCheckedBoxes(updatedCheckedBoxes);

      const allChecked = shiftchangerequest.every((data) =>
        updatedCheckedBoxes.includes(data.id)
      );
      setMasterChecked(allChecked);
    }
  };
  return (
    <>
      <div className="px-10">
      <TableHeading heading={"Shift List"}/>
        <BaseTable
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={shiftchangerequest}
          showOrder={true}
          showAction={true}
          showButton={true}
          showCheckBox={true}
          tableHeaders={Header}
          tableData={<ShiftRequestList
            data={shiftchangerequest}
            checkedBoxes={checkedBoxes}
            masterChecked={masterChecked}
            handleChange={handleChange} />} button="Add shift" masterChecked={false}       />
      </div>
    </>
  );
};

export default ShiftRequestTable;

