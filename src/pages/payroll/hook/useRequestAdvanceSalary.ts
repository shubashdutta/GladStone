import { useGetAllEmployee } from "@/hooks/employee.hook";
import { useAddManualSalary } from "@/hooks/payroll/manualSalary.hook";
import { getValue } from "@/utils/object";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import { debounce } from "lodash";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

export const useRequestAdvanceSalary = ({
  setVisible,
}: {
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const methods = useForm();
  const [searchTerm, setSearchTerm] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        setSearchQuery(query);
      }, 500),
    []
  );
  const handleSearchChange = useCallback(
    (inputValue: string) => {
      setSearchTerm(inputValue);
      debouncedSearch(inputValue);
    },
    [debouncedSearch]
  );
  const { data: allEmployee, isLoading } = useGetAllEmployee({
    limit: 100,
    page: 1,
    searchQuery: searchQuery,
  });

  const { mutateAsync: addAdvanceSalary } = useAddManualSalary();

  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployee.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        requestedDate: data.requestedDate,
        approvedAmount: data.requestedAmount,
        requestedAmount: data.requestedAmount,
        employee: data.employee,
      };
      const response = await addAdvanceSalary(resData);
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };
  return {
    modalContent,
    methods,
    handleSearchChange,
    allEmployee,
    isLoading,
    storeEmployee,
    onSubmit,
    searchTerm,
  };
};
