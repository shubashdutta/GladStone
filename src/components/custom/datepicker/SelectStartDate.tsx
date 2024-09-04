// src/components/custom/CustomDatePicker.tsx

import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CustomDatePickerProps {
  startDate: Date | null; // Use null for no date selected
  setStartDate: (date: Date | null) => void;
  label?: string;
  style?: string;
  placeHolder?: string; // Placeholder text for the input
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ startDate, setStartDate, label, style, placeHolder }) => {
  return (
    <div className={`w-full flex flex-col gap-2 ${style || ''}`}>
      {label && <label className="text-sm font-semibold">{label}</label>}
      <DatePicker
        selected={startDate}
        onChange={(date: Date | null) => setStartDate(date)}
        dateFormat="yyyy-MM-dd"
        placeholderText={placeHolder || "Select Date"}
        className="w-full px-3 py-2 border border-gray-300 rounded-md"
      />
    </div>
  );
};

export default CustomDatePicker;
