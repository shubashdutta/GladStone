import { IoCloseSharp } from "react-icons/io5";
import { useRef } from "react";
import { FieldValues, FormProvider, SubmitHandler } from "react-hook-form";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { getValue } from "../../../utils/object";
import { showErrorMessage, showSuccessMessage } from "../../../utils/toast";
import Transition from "../../../lib/Transition";
import { useGetAllRoles } from "../../../hooks/role.hook";
import { useGetAllClient } from "../../../hooks/client.hook";
import { useGetAllEmployee } from "../../../hooks/employee.hook";
import InputTitle from "../../../components/custom/InputTitle";
import CustomSelect from "../../../components/form/custom/CustomSelect";
import CustomInput from "../../../components/custom/CustomInput";
import Button from "../../../components/custom/Custombutton";
import {
  useGetSingleSupervisorDetails,
  useUpdateSupervisorDetails,
} from "../../../hooks/supervisor/supervisor.hook";
import { useGetAllWorkstation } from "../../../hooks/workstation.hook";

export interface Props {
  role: string;
  permission: string;
}

interface UpdateStaffModalProps {
  visible: boolean;
  isPending?: boolean;
  onClose: () => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  id: string;
  methods: any;
}

const UpdateSupervisorModal: React.FC<UpdateStaffModalProps> = ({
  visible,
  isPending,
  onClose,
  setVisible,
  title,
  id,
  methods,
}) => {
  const modalContent = useRef<HTMLDivElement>(null);
  const { data: allClient } = useGetAllClient({
    limit: 100,
    page: 1,
  });

  const { data: allEmployee } = useGetAllEmployee({
    limit: 1000,
    page: 1,
  });
  const { data: allWorkstation } = useGetAllWorkstation({
    limit: 100,
    page: 1,
  });
  const storeEmployee: any = [];
  allEmployee &&
    allEmployee?.employees?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item.name };
      storeEmployee.push(formatTourType);
    });

  const storeClient: any = [];
  allClient &&
    allClient?.clients?.results?.map((item: any) => {
      const formatTourType = { label: item.clientName, value: item._id };
      storeClient.push(formatTourType);
    });
  const storeWorkstations: any = [];
  allWorkstation &&
    allWorkstation?.workstations?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeWorkstations.push(formatTourType);
    });
  useClickOutside(modalContent, visible, setVisible);

  const { mutateAsync: updateSupervisor } = useUpdateSupervisorDetails();
  const { data: details } = useGetSingleSupervisorDetails(id!);

  const { data: allRoles } = useGetAllRoles({
    limit: 100,
    page: 1,
  });

  const storeRoles: any = [];
  allRoles &&
    allRoles?.roles?.results?.map((item: any) => {
      const formatTourType = { label: item.label, value: item._id };
      storeRoles.push(formatTourType);
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    try {
      const resData = {
        name: data.employee,
        email: data.email,
        role: data.role,
        client: data.client,
        workStation: data.workStation,
      };
      const response = await updateSupervisor({ id: id, body: resData });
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
                        <InputTitle title="Employee" />
                        <CustomSelect
                          options={storeEmployee || []}
                          name="employee"
                          placeHolder="Select Employee"
                          defaultValue={getValue(details, "_id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Client" />
                        <CustomSelect
                          options={storeClient || []}
                          name="client"
                          placeHolder="Select Client"
                          defaultValue={getValue(details, "client._id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Workstation" />
                        <CustomSelect
                          options={storeWorkstations || []}
                          name="workstation"
                          placeHolder="Workstation"
                          defaultValue={getValue(details, "workStation._id")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Supervisor Email" />
                        <CustomInput
                          type="email"
                          name="email"
                          placeHolder="Supervisor Email"
                          defaultValue={getValue(details, "email")}
                        />
                      </div>
                      <div className="w-full">
                        <InputTitle title="Roles" />
                        <CustomSelect
                          options={storeRoles || []}
                          name="role"
                          placeHolder="Select Role"
                          defaultValue={getValue(details, "role._id")}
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

export default UpdateSupervisorModal;
