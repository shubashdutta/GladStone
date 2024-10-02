import { GoTriangleDown } from "react-icons/go";
import Heading from "../../components/table/Heading";
import PasswordBankModal from "../../components/modal/password/PasswordModal";
import { useState, MouseEvent } from "react";
import BaseTable, { TableHeader } from "../../components/table/BaseTable";
import { getValue } from "../../utils/object";
import PasswordBankTable from "../../components/table/passwordBank/PasswordBankTable";
import CommonFilter from "../../components/filter/CommonFilter";
import { PERMISSION } from "../../config/permissions.config";
import AddPasswordModal from "../../components/modal/password/AddPasswordModal";

interface ExpenseData {
  id: string;
  title: string;
  username: string;
  password: string;
  // Add any other fields that `expenseData` might contain
}

const PasswordBank: React.FC = () => {
  // const [clientId, setClientId] = useState<string>("");
  const [addVisible, setAddVisible] = useState<boolean>(false);

  const [expenseData, setExpenseData] = useState<ExpenseData[]>([]);
  const [visible, setVisible] = useState<boolean>(false);
  // const [isPending, setIsPending] = useState<boolean>(false);
  const [checkedBoxes, setCheckedBoxes] = useState<string[]>([]);
  const [masterChecked, setMasterChecked] = useState<boolean>(false);

  const onClose = () => {
    setVisible(false);
    setAddVisible(false);
  };

  const onOpen = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setVisible(!visible);
  };

  const onDeleteClick = () => {
    setVisible(true);
    // setClientId(id);
  };

  const onAddBtnClick = () => {
    setAddVisible(true);
  };

  const onEditClick = () => {
    // setClientId(id);
    // setUpdateModal(true);
  };

  const onViewClick = () => {
    // Add the navigate logic here if needed
    // navigate(`${PATH.expenseDetails}/${id}`);
  };
  const handleAddPassword = (newPassword: {
    title: string;
    username: string;
    password: string;
  }) => {
    const newPasswordData: ExpenseData = {
      id: Math.random().toString(36).substr(2, 9), // Mock ID, replace with actual logic if needed
      ...newPassword,
    };

    // Update the state to add the new password to the array
    setExpenseData((prevData) => [...prevData, newPasswordData]);
  };

  const Header: TableHeader[] = [
    { title: "S.N" },
    { title: "Title" },
    { title: "Username" },
    { title: "Password" },
  ];

  console.log(expenseData);

  return (
    <>
      <Heading heading={"Others"} />
      <div className="bg-tableColor p-5 rounded-xl text-gray-700">
        <p>Password Bank</p>
        <button
          className="w-full text-sm text-secondaryText flex justify-between mt-5 items-center py-2 rounded-lg"
          onClick={onOpen}
        >
          Keep Your Passwords Safe and Sound
          <GoTriangleDown className="text-sm font-semibold" size={20} />
        </button>
      </div>
      <div className="my-10 bg-tableColor p-5">
        <CommonFilter
          searchPlaceHolder={"Search ..."}
          onAddBtnClick={onAddBtnClick}
          showButton={true}
          buttonName="Add"
          onSearchChange={() => {}}
          permissions={[PERMISSION.MANAGE_LEAVE, PERMISSION.CREATE_LEAVE]}
        />
        <BaseTable
          showCheckBox={false}
          showOrder={false}
          masterChecked={masterChecked}
          tableHeaders={Header}
          checkedBoxes={checkedBoxes}
          setMasterChecked={setMasterChecked}
          setCheckedBoxes={setCheckedBoxes}
          tableCheckedData={getValue(expenseData, "results", [])}
          tableData={
            <PasswordBankTable
              data={expenseData}
              checkedBoxes={checkedBoxes}
              masterChecked={masterChecked}
              onDelete={onDeleteClick}
              onEdit={onEditClick}
              onView={onViewClick}
            />
          }
        />
      </div>
      <PasswordBankModal
        visible={visible}
        // isPending={isPending}
        onClose={onClose}
        setVisible={setVisible}
        title="Enter Password To Unlock Password Bank"
      />
      <AddPasswordModal
        visible={addVisible}
        // isPending={isPending}
        onClose={onClose}
        setVisible={setVisible}
        title="Add Password"
        handleAddPassword={handleAddPassword}
      />
    </>
  );
};

export default PasswordBank;
