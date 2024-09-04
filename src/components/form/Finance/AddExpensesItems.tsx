import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { expenseOptions } from "../../../constants/option"; // Import the expenseOptions array

interface Props {
  setExpenses: (
    val: { description: string; category: string; amount: number }[]
  ) => void;
  expenses: { description: string; category: string; amount: number }[];
}

const AddExpenseItem: React.FC<Props> = ({ setExpenses, expenses }) => {
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState(""); // Initialize to empty string
  const [newAmount, setNewAmount] = useState<number | "">("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAddExpenseItem = () => {
    if (
      newDescription.trim() !== "" &&
      newCategory.trim() !== "" &&
      newAmount !== ""
    ) {
      const updatedExpenses = [
        ...expenses,
        {
          description: newDescription,
          category: newCategory,
          amount: Number(newAmount),
        },
      ];
      setExpenses(updatedExpenses);
      setNewDescription("");
      setNewCategory("");
      setNewAmount("");
    }
  };

  const handleDeleteExpenseItem = (index: number) => {
    const updatedExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(updatedExpenses);
  };

  const handleEditExpenseItem = (index: number) => {
    setEditIndex(index);
    setNewDescription(expenses[index].description);
    setNewCategory(expenses[index].category);
    setNewAmount(expenses[index].amount);
  };

  const handleSaveEdit = () => {
    if (
      editIndex !== null &&
      newDescription.trim() !== "" &&
      newCategory.trim() !== "" &&
      newAmount !== ""
    ) {
      const updatedExpenses = [...expenses];
      updatedExpenses[editIndex] = {
        description: newDescription,
        category: newCategory,
        amount: Number(newAmount),
      };
      setExpenses(updatedExpenses);
      setNewDescription("");
      setNewCategory("");
      setNewAmount("");
      setEditIndex(null);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex flex-col gap-2 w-full rounded-md">
        <textarea
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA] h-[100px]"
          placeholder="Enter Description"
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA]"
        >
          <option value="" disabled>
            Select Category
          </option>
          {expenseOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={newAmount}
          onChange={(e) =>
            setNewAmount(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500 border border-[#CACACA]"
          placeholder="Enter Amount"
        />
        <div className="flex items-center gap-2">
          <div
            className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              editIndex !== null ? handleSaveEdit() : handleAddExpenseItem();
            }}
          >
            {editIndex !== null ? (
              <FaEdit className="text-white" />
            ) : (
              <FaPlus className="text-white" />
            )}
          </div>
        </div>
      </div>
      <table className="w-full mt-4 border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2 px-4 text-sm">Description</th>
            <th className="text-left py-2 px-4 text-sm">Category</th>
            <th className="text-left py-2 px-4 text-sm">Amount</th>
            <th className="text-left py-2 px-4 text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((item, index) => (
            <tr key={index} className="border-b">
              <td className="py-2 px-4 text-sm text-slate-600">
                {item.description}
              </td>
              <td className="py-2 px-4 text-sm text-slate-600">
                {item.category}
              </td>
              <td className="py-2 px-4 text-sm text-slate-600">
                {item.amount}
              </td>
              <td className="py-2 px-4 text-sm text-slate-600">
                <div className="flex gap-2">
                  <div
                    className="h-8 w-8 bg-red-600 rounded-md flex items-center justify-center cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      handleDeleteExpenseItem(index);
                    }}
                  >
                    <FaTrash className="text-white" />
                  </div>
                  <div
                    className="h-8 w-8 bg-blue-600 rounded-md flex items-center justify-center cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      handleEditExpenseItem(index);
                    }}
                  >
                    <FaEdit className="text-white" />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AddExpenseItem;
