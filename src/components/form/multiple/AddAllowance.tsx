import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

interface Props {
  setAllowances: (val: { title: string; amount: string }[]) => void;
  allowances: { title: string; amount: string }[];
}

const AddAllowance: React.FC<Props> = ({ setAllowances, allowances }) => {
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAddAllowance = () => {
    if (newTitle.trim() !== "" && newAmount.trim() !== "") {
      const updatedAllowances = [
        ...allowances,
        { title: newTitle, amount: newAmount },
      ];
      setAllowances(updatedAllowances);
      setNewTitle("");
      setNewAmount("");
    }
  };

  const handleDeleteAllowance = (index: number) => {
    const updatedAllowances = allowances.filter((_, i) => i !== index);
    setAllowances(updatedAllowances);
  };

  const handleEditAllowance = (index: number) => {
    setEditIndex(index);
    setNewTitle(allowances[index].title);
    setNewAmount(allowances[index].amount);
  };

  const handleSaveEdit = () => {
    if (
      editIndex !== null &&
      newTitle.trim() !== "" &&
      newAmount.trim() !== ""
    ) {
      const updatedAllowances = [...allowances];
      updatedAllowances[editIndex] = { title: newTitle, amount: newAmount };
      setAllowances(updatedAllowances);
      setNewTitle("");
      setNewAmount("");
      setEditIndex(null);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex gap-2 w-full rounded-md">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA] "
          placeholder="Enter Title"
        />
        <input
          type="text"
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA] "
          placeholder="Enter Amount"
        />
        <div className="flex items-center gap-2">
          <div
            className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
            onClick={editIndex !== null ? handleSaveEdit : handleAddAllowance}
          >
            {editIndex !== null ? (
              <FaEdit className="text-white" />
            ) : (
              <FaPlus className="text-white" />
            )}
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col gap-5">
        {allowances.map((item, index) => (
          <div key={index} className="w-full justify-between flex gap-5 pt-5">
            <div className="text-[#909090] text-sm">{item.title}</div>
            <div className="text-[#909090] text-sm">{item.amount}</div>
            <div className="flex gap-2">
              <div
                className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
                onClick={() => handleDeleteAllowance(index)}
              >
                <FaTrash className="text-white" />
              </div>
              <div
                className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
                onClick={() => handleEditAllowance(index)}
              >
                <FaEdit className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddAllowance;
