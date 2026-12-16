import { IoCloseSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import {
  useGetSinglePayrollDetails,
  useUpdatePayrollStatus,
} from "../../../hooks/payroll/monthlyPayroll.hook";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import { getValue } from "../../../utils/object";
import Transition from "../../../lib/Transition";
import InputTitle from "../../../components/custom/InputTitle";
import Button from "../../../components/custom/Custombutton";
import CustomSelect from "../../../components/custom/CustomInputSelect";
import { StatusOptions } from "../../../constants/option";
import SettlementForm from "../../../components/settlement/SettlementForm";
import type {
  EmployeeOption,
  SettlementAdjustment,
  SettlementFormData,
} from "../../../components/settlement/SettlementTypes";
import {
  createAdjustment,
  createEmptyForm,
  createSettlementPayload,
  getBreakdown,
} from "../../../components/settlement/settlementUtils";
import { useCreateSettlement } from "../../../hooks/usesettlement.hook";
import { useGetAllEmployee } from "../../../hooks/employee.hook";

export interface Props {
  role: string;
  permission: string;
}

interface StatusChangeModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const StatusChangeModal: React.FC<StatusChangeModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<SettlementFormData>(createEmptyForm);
  const isCash =
    String(methods.watch("paymentMethod") || "").toLowerCase() === "cash";

  const { mutateAsync: updateClient } = useUpdatePayrollStatus();
  const { data: details, isLoading: detailsLoading, isError: detailsError } =
    useGetSinglePayrollDetails(id!);
  const { mutateAsync: createSettlement, isPending: isCreating } =
    useCreateSettlement();
  const { data: employeeData, isError: employeesError } = useGetAllEmployee({
    page: 1,
    limit: 100,
    enabled: visible && isCash,
  });
  useClickOutside(modalContent, visible, (nextVisible) => {
    if (!isCreating) setVisible(nextVisible);
  });

  const payrollEmployee: unknown = getValue(details, "employee", null);
  const employeeId =
    typeof payrollEmployee === "string"
      ? payrollEmployee
      : payrollEmployee &&
          typeof payrollEmployee === "object" &&
          "_id" in payrollEmployee &&
          typeof payrollEmployee._id === "string"
        ? payrollEmployee._id
        : "";
  const employeeName =
    payrollEmployee &&
    typeof payrollEmployee === "object" &&
    "name" in payrollEmployee &&
    typeof payrollEmployee.name === "string"
      ? payrollEmployee.name
      : "";
  const employees: EmployeeOption[] = employeeData?.employees?.results ?? [];
  const employeeOptions =
    employeeId && !employees.some((employee) => employee._id === employeeId)
      ? [...employees, { _id: employeeId, name: employeeName || employeeId }]
      : employees;

  useEffect(() => {
    if (visible) setFormData(createEmptyForm());
  }, [id, visible]);

  useEffect(() => {
    if (visible && employeeId) {
      setFormData((current) => ({ ...current, employee: employeeId }));
    }
  }, [id, visible, employeeId]);

  const handleFieldChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  > = (event) => {
    const { name, value, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleAdjustmentChange = (
    adjustmentId: string,
    field: keyof SettlementAdjustment,
    value: string | number,
  ) => {
    setFormData((current) => ({
      ...current,
      adjustments: current.adjustments.map((adjustment) =>
        adjustment.id === adjustmentId
          ? {
              ...adjustment,
              [field]: field === "amount" ? Number(value) : value,
            }
          : adjustment,
      ),
    }));
  };

  const handleSettlementSubmit: React.FormEventHandler<HTMLFormElement> = async (
    event,
  ) => {
    event.preventDefault();
    if (isCreating) return;
    if (!formData.employee.trim()) {
      showErrorMessage("Please select an employee.");
      return;
    }
    if (!formData.lastWorkingDate) {
      showErrorMessage("Last working date is required.");
      return;
    }

    try {
      await createSettlement(createSettlementPayload(formData));
      showSuccessMessage("Settlement created successfully.");
      setVisible(false);
      methods.reset();
    } catch (error) {
      showErrorMessage(
        error instanceof Error ? error.message : "Could not save settlement.",
      );
    }
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        paymentMethod: data.paymentMethod,
      };
      const response = await updateClient({ body: resData, id: id });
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
          className={`bg-white border border-transparent overflow-auto ${
            isCash ? "max-w-4xl" : "max-w-xl"
          } w-full max-h-full rounded shadow-lg`}
        >
          <div className="relative bg-white rounded-lg shadow ">
            <div className="flex items-start justify-between p-5 border-b rounded-t ">
              <h3 className="text-xl font-semibold ">{title}</h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center "
                data-modal-toggle="add-user-modal"
                onClick={onClose}
                disabled={isCreating}
              >
                <IoCloseSharp className="text-3xl" />
              </button>
            </div>
            <FormProvider {...methods}>
              <form
                onSubmit={
                  isCash
                    ? (event) => event.preventDefault()
                    : methods.handleSubmit(onSubmit)
                }
              >
                <div className="w-full flex flex-col gap-5 p-6">
                  <div className="flex flex-col gap-5">
                    <div className="w-full">
                      <InputTitle title="Payment via" />
                      <CustomSelect
                        options={StatusOptions || []}
                        name="paymentMethod"
                        placeHolder="Select Status"
                        defaultValue={getValue(details, "role")}
                        disabled={isCreating}
                        onValueChange={(value) =>
                          methods.setValue("paymentMethod", value, {
                            shouldDirty: true,
                            shouldTouch: true,
                            shouldValidate: true,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                {!isCash && (
                  <div className="items-center p-6 border-t border-gray-200 rounded-b ">
                    <Button
                      title={title}
                      styles="bg-indigo-500 hover:bg-indigo-600 w-full text-white"
                      disabled={isPending}
                    />
                  </div>
                )}
              </form>
              {isCash && (
                <div className="px-6 pb-6">
                  {(detailsError || (!detailsLoading && !employeeId)) && (
                    <p role="alert" className="mb-3 text-sm text-red-600">
                      Could not load the payroll employee.
                    </p>
                  )}
                  {employeesError && (
                    <p role="alert" className="mb-3 text-sm text-red-600">
                      Could not load the employee list.
                    </p>
                  )}
                  <SettlementForm
                    formData={formData}
                    employees={employeeOptions}
                    isEditing={false}
                    isCreating={
                      isCreating || detailsLoading || detailsError || !employeeId
                    }
                    liveBreakdown={getBreakdown(formData)}
                    onFieldChange={handleFieldChange}
                    onAdjustmentChange={handleAdjustmentChange}
                    onAddAdjustment={() =>
                      setFormData((current) => ({
                        ...current,
                        adjustments: [...current.adjustments, createAdjustment()],
                      }))
                    }
                    onRemoveAdjustment={(adjustmentId) =>
                      setFormData((current) => ({
                        ...current,
                        adjustments: current.adjustments.filter(
                          (adjustment) => adjustment.id !== adjustmentId,
                        ),
                      }))
                    }
                    onSubmit={handleSettlementSubmit}
                    onCancel={onClose}
                  />
                </div>
              )}
            </FormProvider>
          </div>
        </div>
      </Transition>
    </>
  );
};

export default StatusChangeModal;
