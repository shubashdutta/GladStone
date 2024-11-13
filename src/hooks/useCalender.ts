import { useState, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  addDays,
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

  // Generate weeks for the current month only
  const generateWeeks = () => {
    const weeksArray = [];
    let startOfTheMonth = startOfMonth(currentDate);
    const endOfTheMonth = endOfMonth(currentDate);

    while (startOfTheMonth <= endOfTheMonth) {
      const days = Array.from({ length: 7 }).map((_, i) => {
        const day = addDays(startOfTheMonth, i);
        return {
          date: day,
          isCurrentMonth: isSameMonth(day, currentDate),
          isSelected: isSameDay(day, selectedDate),
        };
      });

      // Add only weeks with dates within the current month
      weeksArray.push(days.filter((day) => isSameMonth(day.date, currentDate)));

      startOfTheMonth = addWeeks(startOfTheMonth, 1);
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
