// useCalendar.ts
import { useState, useEffect } from "react";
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
} from "date-fns";

export const useCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weeks, setWeeks] = useState<
    { date: Date; isCurrentMonth: boolean; isSelected: boolean }[][]
  >([]);

  // Generate weeks with weekday headers and date cells
  const generateWeeks = () => {
    const weeksArray = [];
    let startOfTheWeek = startOfWeek(startOfMonth(currentDate));
    const endOfTheMonth = endOfMonth(currentDate);

    while (startOfTheWeek <= endOfTheMonth) {
      const days = Array.from({ length: 7 }).map((_, i) => {
        const day = addDays(startOfTheWeek, i);
        return {
          date: day,
          isCurrentMonth: isSameMonth(day, currentDate),
          isSelected: isSameDay(day, selectedDate),
        };
      });
      weeksArray.push(days);
      startOfTheWeek = addWeeks(startOfTheWeek, 1);
    }

    setWeeks(weeksArray);
  };

  useEffect(() => {
    generateWeeks();
  }, [currentDate, selectedDate]);

  // Select a date
  const selectDate = (date: Date) => {
    setSelectedDate(date);
  };

  // Change to the previous month
  const prevMonth = () => {
    setCurrentDate((date) => startOfMonth(subMonths(date, 1)));
  };

  // Change to the next month
  const nextMonth = () => {
    setCurrentDate((date) => startOfMonth(addMonths(date, 1)));
  };

  return {
    currentDate,
    selectedDate,
    weeks,
    prevMonth,
    nextMonth,
    selectDate,
  };
};
