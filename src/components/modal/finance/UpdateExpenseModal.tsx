import { IoCloseSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import InputTitle from "../../custom/InputTitle";
import Button from "../../custom/Custombutton";
import CustomInput from "../../form/custom/CustomInput";
import {
  useGetSingleExpensesDetails,
  useUpdateExpensesDetails,
} from "../../../hooks/finance/expenses.hook";
import { useGetAllVendor } from "../../../hooks/company/vendor.hook";
import StartDate from "../../custom/datepicker/StartDate";
import AddExpenseItem from "../../form/Finance/AddExpensesItems";
import CustomSelect from "../../form/custom/CustomSelect";
import { currencyOptions } from "../../../constants/currency";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateExpensesModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateExpensesModal: React.FC<UpdateExpensesModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const [expenses, setExpenses] = useState<
    { description: string; category: string; amount: number }[]
  >([]);

  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateExpenses } = useUpdateExpensesDetails();
  const { data: details } = useGetSingleExpensesDetails(id!);


  const { data: allVendors } = useGetAllVendor({
    limit: 100,
    page: 1,
  });

  const storeVendors: any = [];
  allVendors &&
    allVendors?.vendors?.results?.map((item: any) => {
      const formatTourType = { label: item.companyName, value: item._id };
      storeVendors.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        vendor: data.vendor,
        currency: data.currency,
        items: expenses,
        invoice: data.invoice,
        expenseDate: data.start_date,
        vatAmount: data.vatAmount,
      };
      const response = await updateExpenses({ id: id, body: resData });
      showSuccessMessage(getValue(response, "message"));
      setVisible(false);
      methods.reset();
    } catch (err) {
      showErrorMessage(getValue(err, "message"));
    }
  };
  useEffect(() => {
    if (details) {
      const itemsWithoutId = getValue(details, "items").map(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        ({ _id, ...rest }: { _id: string; description: string; category: string; amount: number }) => rest
      );
      setExpenses(itemsWithoutId);
    }
  }, [details]);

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
                        <InputTitle title="Vendor" />
                        <CustomSelect
                          options={storeVendors || []}
                          name="vendor"
                          placeHolder="Select vendor"
                          defaultValue={getValue(details, "vendor")}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Currency" />
                        <CustomSelect
                          options={currencyOptions || []}
                          name="currency"
                          placeHolder="Select currency"
                          defaultValue={getValue(details, "currency")}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Invoice Number" />
                        <CustomInput
                          type="text"
                          name="invoice"
                          placeHolder="Invoice Number"
                          defaultValue={getValue(details, "invoice")}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Expense Date" />
                        <StartDate
                          defaultValue={getValue(details, "expenseDate")}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="VAT Percent" />
                        <CustomInput
                          type="text"
                          name="vatAmount"
                          placeHolder="VAT Amount"
                          defaultValue={getValue(details, "vatAmount")}
                        />
                      </div>

                      <div className="w-full">
                        <InputTitle title="Expenses List" />
                        <AddExpenseItem
                          expenses={expenses}
                          setExpenses={setExpenses}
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

export default UpdateExpensesModal;
