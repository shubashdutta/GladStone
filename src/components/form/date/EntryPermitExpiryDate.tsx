import React, { useState, useEffect, useMemo } from "react";

interface DatePickerProps {
  initialYear?: number;
  initialMonth?: number;
  initialDay?: number;
  onEntryPermitExpiryDateChange: (date: {
    year: number;
    month: number;
    day: number;
  }) => void;
}

const EntryPermitExpiryDateChange: React.FC<DatePickerProps> = ({
  initialYear,
  initialMonth,
  initialDay,
  onEntryPermitExpiryDateChange,
}) => {
  const [year, setYear] = useState<number>(
    initialYear || new Date().getFullYear()
  );
  const [month, setMonth] = useState<number>(
    initialMonth || new Date().getMonth() + 1
  );
  const [day, setDay] = useState<number>(initialDay || new Date().getDate());

  const generateYears = (startYear: number, endYear: number): number[] => {
    const years = [];
    for (let i = startYear; i <= endYear; i++) {
      years.push(i);
    }
    return years;
  };

  const generateMonths = (): number[] => {
    return Array.from({ length: 12 }, (_, i) => i + 1);
  };

  const generateDays = (year: number, month: number): number[] => {
    const date = new Date(year, month, 0);
    const days = Array.from({ length: date.getDate() }, (_, i) => i + 1);
    return days;
  };

  const years = useMemo(() => generateYears(1900, 2100), []);
  const months = useMemo(() => generateMonths(), []);
  const days = useMemo(() => generateDays(year, month), [year, month]);

  useEffect(() => {
    if (initialMonth && initialYear && initialDay) {
      setMonth(initialMonth);
      setYear(initialYear);
      setDay(initialDay);
    }
  }, [initialMonth, initialDay, initialYear]);

  useEffect(() => {
    onEntryPermitExpiryDateChange({ year, month, day });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, month, day]);

  return (
    <div className="w-full date-picker flex gap-2">
      <select
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] p-2 bg-white"
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
      <select
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
        className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] p-2 bg-white"
      >
        {months.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select
        value={day}
        onChange={(e) => setDay(Number(e.target.value))}
        className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] p-2 bg-white"
      >
        {days.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  );
};

export default EntryPermitExpiryDateChange;
