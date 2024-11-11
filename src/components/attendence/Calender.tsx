// ScrollableWeeklyCalendar.js
import { useState } from "react";
import {
  format,
  startOfWeek,
  addDays,
  startOfMonth,
  endOfMonth,
  addWeeks,
  subMonths,
  addMonths,
  isSameMonth,
  isSameDay,
  isSaturday,
} from "date-fns";

interface Props {
  setWeeks?: any;
  setDays?: any;
}
const Calendar: React.FC<Props> = ({ setDays }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Header with month display and navigation for months
  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center py-2">
        <button
          onClick={prevMonth}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          Previous Month
        </button>
        <h2 className="text-lg font-semibold">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <button
          onClick={nextMonth}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          Next Month
        </button>
      </div>
    );
  };

  // Render weeks with repeating weekday headers
  const renderWeeks = () => {
    const weeks = [];
    let startOfTheWeek = startOfWeek(startOfMonth(currentDate));
    const endOfTheMonth = endOfMonth(currentDate);

    while (startOfTheWeek <= endOfTheMonth) {
      weeks.push(
        <div className="min-w-max">
          {/* Render weekday names */}
          <div className="grid grid-cols-7 gap-2 ">
            {Array.from({ length: 7 }).map((_, i) => {
              const day = addDays(startOfTheWeek, i);
              const isSat = isSaturday(day);

              return (
                <div
                  key={i}
                  className={`text-center  pt-3  text-sm ${
                    isSat
                      ? "text-white bg-red-600  rounded-t-lg "
                      : "text-gray-600"
                  }`}
                >
                  {format(day, "EEE")}
                </div>
              );
            })}
          </div>

          {/* Render dates for the current week */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 7 }).map((_, i) => {
              const day = addDays(startOfTheWeek, i);
              const isSelected = isSameDay(day, selectedDate);
              const isSat = isSaturday(day);
              const isCurrentMonth = isSameMonth(day, currentDate);

              return (
                <div
                  key={i}
                  className={`px-3 text-center cursor-pointer rounded-lg text-sm py-3 
                    ${isSelected ? "bg-blue-500 text-white" : ""}
                    ${
                      isSat
                        ? " bg-red-600  text-white rounded-b-lg rounded-none"
                        : ""
                    }
                    ${!isCurrentMonth ? "text-gray-400" : "text-gray-700"}
                    hover:bg-blue-200 transition-colors `}
                  onClick={() => onDateClick(day)}
                >
                  {format(day, "d")}
                  {setDays(format(day, "d"))}
                </div>
              );
            })}
          </div>
        </div>
      );
      startOfTheWeek = addWeeks(startOfTheWeek, 1);
    }

    return weeks;
  };

  const onDateClick = (day: any) => {
    setSelectedDate(day);
  };

  // Change to the previous month
  const prevMonth = () => {
    setCurrentDate((date) => startOfMonth(subMonths(date, 1)));
  };

  // Change to the next month
  const nextMonth = () => {
    setCurrentDate((date) => startOfMonth(addMonths(date, 1)));
  };

  return (
    <div className="w-full mx-auto p-4 border rounded-lg shadow-md bg-white my-4 ">
      {renderHeader()}
      <div className="overflow-x-auto flex space-x-4">
        {/* Render weeks with repeating days and dates */}
        {renderWeeks()}
      </div>
    </div>
  );
};

export default Calendar;
