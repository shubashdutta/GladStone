/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { showErrorMessage } from "../../../utils/toast";
import InputTitle from "../../../components/custom/InputTitle";
import CustomDatePicker from "../../../components/custom/datepicker/CstomDatePicker";
import { formatDate } from "../../../utils/date";
import { useGenerateSpecificEmployeePayroll } from "../../../hooks/payroll/monthlyPayroll.hook";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import CustomSelect from "../../../components/form/custom/CustomSelect";

interface PopupProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedWorkplan?: any;
  selectedDay?: any;
  selectedEmpid?: any;
  isinLeave?: boolean;
  hidePresent?: boolean;
}
const SpecificEmployeePayroll = ({ isOpen, setIsOpen }: PopupProps) => {
  const { mutateAsync: generatePayroll, isPending } =
    useGenerateSpecificEmployeePayroll();
  const { data: allEmployee } = useGetAllEmployee({
    limit: 1000,
    page: 1,
  });
  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeEmployee.push(formatTourType);
    });

  const methods = useForm();

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const res = {
        date: formatDate(data.monthlyPayroll, "YYYY-MM-DD"),
        employeeId: data.employee,
      };
      await generatePayroll(res);
      methods.reset();
      setIsOpen(false);
    } catch (err) {
      showErrorMessage(
        err instanceof Error
          ? err.message
          : "An error occurred while generating employee payroll."
      );
    }
  };

  const close = () => {
    if (isPending) return;
    methods.reset();
    setIsOpen(false);
  };

  return (
    isOpen && (
      <Dialog
        open={isOpen}
        as="div"
        className="relative z-20 focus:outline-none transition-all"
        onClose={close}
      >
        <div className="z-10 fixed inset-0 flex justify-center bg-black/12 bg-black/40 backdrop-blur-sm w-full overflow-y-auto">
          <div className="flex justify-center items-center p-4 w-full min-h-full">
            <DialogPanel
              className={`w-full m-6 max-w-md rounded-xl transition-all duration-75 ease-out  bg-surface px-2 pb-6`}
            >
              <div className="px-10">
                <DialogTitle className="flex justify-center items-center m-0 pt-10 pb-10 rounded-t-lg w-full">
                  <h1 className="m-auto font-medium text-center text-xl">
                    Generate Payroll for Employee
                  </h1>
                  <button onClick={close} className="pt-1 md:pt-2 pr-1 md:pr-2">
                    <CgClose className="text-xl" />
                  </button>
                </DialogTitle>

                <div className="flex flex-col gap-2 w-full items-center justify-center">
                  <div>
                    <FormProvider {...methods}>
                      <form onSubmit={methods.handleSubmit(onSubmit)}>
                        <div className="w-52">
                          <InputTitle title=" Generate Payroll Monthly" />

                          <CustomDatePicker
                            name="monthlyPayroll"
                            defaultValue={new Date()}
                          />
                        </div>
                        <div className="w-full">
                          <InputTitle title="Employee" />
                          <CustomSelect
                            options={storeEmployee || []}
                            name="employee"
                            placeHolder="Select Employee"
                          />
                        </div>
                        <button
                          className="w-52 bg-red-500 text-white rounded-md p-2 my-2 disabled:opacity-50"
                          type="submit"
                          disabled={isPending}
                        >
                          {isPending ? "Generating..." : "Generate"}
                        </button>
                      </form>
                    </FormProvider>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    )
  );
};

export default SpecificEmployeePayroll;
