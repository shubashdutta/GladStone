import { IoCloseSharp } from "react-icons/io5";
import { useCallback, useMemo, useRef, useState } from "react";

import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../../hooks/useClickOutside";
import { getValue } from "../../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../../utils/toast";
import Transition from "../../../../lib/Transition";
import InputTitle from "../../../../components/custom/InputTitle";
import Button from "../../../../components/custom/Custombutton";

import CustomSelect from "../../../../components/custom/CustomInputSelect";

import { useGetAllStaff } from "../../../../hooks/staff.hooks";
import { useGetAllEmployee } from "../../../../hooks/employee.hook";
import { priorityOptions } from "../../../../constants/option";
import CustomTextArea from "../../../../components/form/custom/CustomtextArea";
import {
  useGetSingleVisaProcessDetails,
  useUpdateVisaProcessDetails,
} from "../../../../hooks/legalprocess/visaProcess.hook";
import StartDate from "../../../../components/custom/datepicker/StartDate";
import { debounce } from "lodash";
import CustomReactSelect from "@/components/custom/CustomReactSelect";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateVisaModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateVisaModal: React.FC<UpdateVisaModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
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
  const { data: allStaffs } = useGetAllStaff({
    limit: 100,
    page: 1,
  });
  const { data: allEmployees, isLoading } = useGetAllEmployee({
    limit: 100,
    page: 1,
    searchQuery: searchQuery,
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

  const modalContent = useRef<HTMLDivElement>(null);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateVisaProcess } = useUpdateVisaProcessDetails();
  const { data: details } = useGetSingleVisaProcessDetails(id!);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        appliedDate: data.start_date,
        appliedFor: data.appliedfor,
        appliedBy: data.appliedby,
        priority: data.priority,
        notes: data.notes,
      };
      const response = await updateVisaProcess({ body: resData, id: id });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };

  return (
    <>
      <Transition
        className="fixed inset-0 bg-slate-900 bg-opacity-30 z-50 transition-opacity"
        show={visible}
        enter="transition ease-out duration-200"
        enterStart="opacity-0"
        enterEnd="opacity-100"
        leave="transition ease-out duration-100"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
        aria-hidden="true"
      />

      <Transition
        id={"category"}
        className="fixed inset-0 z-[100] overflow-hidden flex items-start top-20 mb-4 justify-center px-4 sm:px-6"
        role="dialog"
        aria-modal="true"
        show={visible}
        enter="transition ease-in-out duration-200"
        enterStart="opacity-0 translate-y-4"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-in-out duration-200"
        leaveStart="opacity-100 translate-y-0"
        leaveEnd="opacity-0 translate-y-4"
      >
        <div
          ref={modalContent}
          className="bg-white  border border-transparent  overflow-auto max-w-xl w-full max-h-full rounded shadow-lg"
        >
          <div className="relative bg-white rounded-lg shadow ">
            <div className="flex items-start justify-between p-5 border-b rounded-t ">
              <h3 className="text-xl font-semibold ">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                data-modal-toggle="add-user-modal"
                onClick={onClose}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="w-full flex flex-col gap-5 p-6">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col  gap-5">
                      <div className="w-full">
                        <InputTitle title="Applied Date" />
                        <StartDate
                          defaultValue={getValue(details, "appliedDate")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Applied For" />

                        <CustomReactSelect
                          name="appliedfor"
                          placeholder="Search Employee..."
                          options={storeEmployees || []}
                          isSearchable
                          onInputChange={handleSearchChange}
                          isLoading={isLoading}
                          inputValue={searchTerm}
                          defaultValue={getValue(details, "employee._id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Applied By" />
                        <CustomSelect
                          options={storeStaffs || []}
                          name="appliedby"
                          placeHolder="Select Staff"
                          defaultValue={getValue(details, "appliedBy._id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Priority" />
                        <CustomSelect
                          options={priorityOptions || []}
                          name="priority"
                          placeHolder="Select JobType"
                          defaultValue={getValue(details, "priority")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Notes" />
                        <CustomTextArea
                          name="notes"
                          placeHolder="Notes "
                          defaultValue={getValue(details, "notes")}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="items-center p-6 border-t border-gray-200 rounded-b ">
                  <Button
                    title={title}
                    styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
                    disabled={isPending}
                  />
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default UpdateVisaModal;
