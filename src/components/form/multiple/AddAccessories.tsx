import React, { useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

interface Props {
  placeHolder: string;
  type: string;
  required?: boolean;
  setHighlights: (val: { data: string }[]) => void;
  highlights: { data: string }[];
}

const AddAccessories: React.FC<Props> = ({
  placeHolder,
  type,
  required,
  setHighlights,
  highlights,
}) => {
  console.log(highlights);
  const [newHighlight, setNewHighlight] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const validationRules: {
    [key: string]: string | { value: RegExp; message: string };
  } = {};

  if (required) {
    validationRules.required = "This field is required";
  }

  const handleAddHighlight = () => {
    if (newHighlight.trim() !== "") {
      const updatedHighlights = [...highlights, { data: newHighlight }];
      setHighlights(updatedHighlights);
      setNewHighlight("");
    }
  };

  const handleDeleteHighlight = (index: number) => {
    const updatedHighlights = highlights?.filter((_, i) => i !== index);
    setHighlights(updatedHighlights);
  };

  const handleEditHighlight = (index: number) => {
    setEditIndex(index);
    setNewHighlight(highlights[index].data);
  };

  const handleSaveEdit = () => {
    if (editIndex !== null && newHighlight?.trim() !== "") {
      const updatedHighlights = [...highlights];
      updatedHighlights[editIndex] = { data: newHighlight };
      setHighlights(updatedHighlights);
      setNewHighlight("");
      setEditIndex(null);
    }
  };

  const onHighlightChange = (val: string) => {
    setNewHighlight(val);
  };

  return (
    <div className="w-full flex flex-col gap-2 ">
      <div className="flex gap-2 w-full rounded-md">
        <input
          type={type}
          value={newHighlight}
          onChange={(e) => onHighlightChange(e.target.value)}
          className="w-full outline-none py-2 px-4 rounded-md text-sm text-slate-500  border border-[#CACACA] "
          placeholder={placeHolder}
        />
        <div className="flex items-center gap-2">
          <div
            className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
            onClick={editIndex !== null ? handleSaveEdit : handleAddHighlight}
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
        {Array.isArray(highlights) &&
          highlights?.map((item: any, index) => (
            <div key={index} className="w-full justify-between flex gap-5 pt-5">
              <div className="text-[#909090] text-sm">
                {item.data ? item.data : item}
              </div>
              <div className="flex gap-2">
                <div
                  className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
                  onClick={() => handleDeleteHighlight(index)}
                >
                  <FaTrash className="text-white" />
                </div>
                <div
                  className="h-10 w-10 bg-green-600 rounded-md flex items-center justify-center cursor-pointer"
                  onClick={() => handleEditHighlight(index)}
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

export default AddAccessories;
