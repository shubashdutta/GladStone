import { useGetAllEmployee } from "@/hooks/employee.hook";
import { useAddVisaProcess } from "@/hooks/legalprocess/visaProcess.hook";
import { useGetAllStaff } from "@/hooks/staff.hooks";
import { getValue } from "@/utils/object";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";
import { debounce } from "lodash";
import { useCallback, useMemo, useRef, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";

export const useAddVisaModal = ({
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
  const { data: allEmployees, isLoading } = useGetAllEmployee({
    limit: 100,
    page: 1,
    searchQuery: searchQuery,
  });
  const { mutateAsync: AddVisaProcess } = useAddVisaProcess();

  const { data: allStaffs } = useGetAllStaff({
    limit: 100,
    page: 1,
  });

  const storeStaffs: any = [];
  allStaffs &&
    allStaffs?.staffs?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeStaffs.push(formatTourType);
    });

  const storeEmployees: any = [];
  allEmployees &&
    allEmployees?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployees.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        appliedDate: data.start_date,
        appliedFor: data.appliedfor,
        appliedBy: data.appliedby,
        priority: data.priority,
        notes: data.notes,
      };
      const response = await AddVisaProcess(resData);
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
    onSubmit,
    handleSearchChange,
    searchTerm,
    isLoading,
    storeStaffs,
    storeEmployees,
  };
};
