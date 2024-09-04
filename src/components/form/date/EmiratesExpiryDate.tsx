import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { getDaysInMonth } from "date-fns";

interface Props {
  required?: boolean;
  emirates_expiration_day?: number | string;
  emirates_expiration_month?: number | string;
  emirates_expiration_year?: number | string;
}

const EmiratesExpiryDate: React.FC<Props> = ({
  required,
  emirates_expiration_day,
  emirates_expiration_month,
  emirates_expiration_year,
}) => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const emiratesExpiryYear = watch("emiratesExpiryYear");
  const emiratesExpiryMonth = watch("emiratesExpiryMonth");
  const emiratesExpiryDay = watch("emiratesExpiryDay");
  const [daysInMonth, setDaysInMonth] = useState(0);

  // Use localStorage to persist data across tabs
  useEffect(() => {
    const storedYear = localStorage.getItem("emiratesExpiryYear");
    const storedMonth = localStorage.getItem("emiratesExpiryMonth");
    const storedDay = localStorage.getItem("emiratesExpiryDay");

    if (storedYear) {
      setValue("emiratesExpiryYear", parseInt(storedYear, 10));
    }
    if (storedMonth) {
      setValue("emiratesExpiryMonth", parseInt(storedMonth, 10));
    }
    if (storedDay) {
      setValue("emiratesExpiryDay", parseInt(storedDay, 10));
    }
  }, [setValue]);

  useEffect(() => {
    if (emiratesExpiryYear && emiratesExpiryMonth) {
      const days = getDaysInMonth(
        new Date(emiratesExpiryYear, emiratesExpiryMonth - 1)
      );
      setDaysInMonth(days);
      if (!emiratesExpiryDay) {
        setValue("emiratesExpiryDay", String(emirates_expiration_day ?? days));
      }
    } else {
      setDaysInMonth(0);
    }
  }, [
    emiratesExpiryYear,
    emiratesExpiryMonth,
    emirates_expiration_day,
    emiratesExpiryDay,
    setValue,
  ]);

  useEffect(() => {
    if (emirates_expiration_year) {
      setValue("emiratesExpiryYear", Number(emirates_expiration_year));
    }
    if (emirates_expiration_month && emirates_expiration_year) {
      setValue("emiratesExpiryMonth", Number(emirates_expiration_month));
      const year = Number(emirates_expiration_year);
      const month = Number(emirates_expiration_month) - 1;
      const days = getDaysInMonth(new Date(year, month));
      setDaysInMonth(days);
      setValue("emiratesExpiryDay", String(emirates_expiration_day ?? days));
    }
  }, [
    emirates_expiration_year,
    emirates_expiration_month,
    emirates_expiration_day,
    setValue,
  ]);

  // Save selected values to localStorage
  useEffect(() => {
    if (emiratesExpiryYear) {
      localStorage.setItem("emiratesExpiryYear", emiratesExpiryYear.toString());
    }
    if (emiratesExpiryMonth) {
      localStorage.setItem(
        "emiratesExpiryMonth",
        emiratesExpiryMonth.toString()
      );
    }
    if (emiratesExpiryDay) {
      localStorage.setItem("emiratesExpiryDay", emiratesExpiryDay.toString());
    }
  }, [emiratesExpiryYear, emiratesExpiryMonth, emiratesExpiryDay]);

  const years = Array.from({ length: 201 }, (_, index) => 1900 + index);
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="flex gap-5">
      <div className="w-full flex flex-col gap-2">
        <div className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] pr-2">
          <select
            {...register("emiratesExpiryYear", {
              required: required ? "This field is required" : false,
            })}
            className="w-full outline-none py-2 pl-4 rounded-md text-sm text-slate-700"
            value={emiratesExpiryYear || ""}
          >
            <option value="">YYYY</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        {errors.emiratesExpiryYear && (
          <span className="text-red-500 text-sm">
            {errors.emiratesExpiryYear.message?.toString()}
          </span>
        )}
      </div>

      <div className="w-full flex flex-col gap-2">
        <div className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] pr-2">
          <select
            {...register("emiratesExpiryMonth", {
              required: required ? "This field is required" : false,
            })}
            className="w-full outline-none py-2 pl-4 rounded-md text-sm text-slate-700"
            value={emiratesExpiryMonth || ""}
            disabled={!emiratesExpiryYear}
          >
            <option value="">MM</option>
            {monthNames.map((month, index) => (
              <option key={index} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>

        {errors.emiratesExpiryMonth && (
          <span className="text-red-500 text-sm">
            {errors.emiratesExpiryMonth.message?.toString()}
          </span>
        )}
      </div>

      <div className="w-full flex flex-col gap-2">
        <div className="w-full flex flex-col h-fit rounded-md border-[1px] border-[#CACACA] pr-2">
          <select
            {...register("emiratesExpiryDay", {
              required: required ? "This field is required" : false,
            })}
            className="w-full outline-none py-2 pl-4 rounded-md text-sm text-slate-700"
            value={emiratesExpiryDay || ""}
            disabled={!emiratesExpiryMonth || !emiratesExpiryYear}
          >
            <option value="">DD</option>
            {Array.from({ length: daysInMonth }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1}
              </option>
            ))}
          </select>
        </div>

        {errors.emiratesExpiryDay && (
          <span className="text-red-500 text-sm">
            {errors.emiratesExpiryDay.message?.toString()}
          </span>
        )}
      </div>
    </div>
  );
};

export default EmiratesExpiryDate;
