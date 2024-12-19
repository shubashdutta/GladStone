import { FormProvider, useForm } from "react-hook-form";
import InputTitle from "../../custom/InputTitle";
import CustomInputCheck from "../../form/CustomInputCheck";
import CustomSelect from "../../form/custom/CustomSelect"; // Adjusted import
import { useGetAllJobs } from "../../../hooks/jobs.hook";
import { useGetAllWorkstation } from "../../../hooks/workstation.hook";
import { useGetAllShift } from "../../../hooks/shifts.hook";
import { workTypeOptions } from "../../../constants/option";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";

interface Props {
  required?: boolean;
  handleChange: (name: string, value: string | number | boolean) => void;
  employeeFormData: Record<string, any>;
  isActive: boolean;
  setIsActive: (value: boolean) => void;
}

const TabContent2: React.FC<Props> = ({
  handleChange,
  employeeFormData,
  isActive,
  setIsActive,
}) => {
  const methods = useForm();

  const { data: allJobsData } = useGetAllJobs({ page: 1, limit: 100 });
  const { data: allWorkstationData } = useGetAllWorkstation({
    page: 1,
    limit: 100,
  });
  const { data: allShiftData } = useGetAllShift({ page: 1, limit: 100 });

  const storeJobs: any = [];
  allJobsData &&
    allJobsData?.jobs?.results?.map((item: any) => {
      const formatTourType = { label: item.title, value: item._id };
      storeJobs.push(formatTourType);
    });

  const storeWorkstations: any = [];
  allWorkstationData &&
    allWorkstationData?.workstations?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeWorkstations.push(formatTourType);
    });

  const storeShifts: any = [];
  allShiftData &&
    allShiftData?.shifts?.results?.map((item: any) => {
      const formatTourType = { label: item.name, value: item._id };
      storeShifts.push(formatTourType);
    });

  const handleToggle = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setIsActive(!isActive);
  };
  return (
    <div>
      <FormProvider {...methods}>
        <form>
          <div className="w-full flex flex-col gap-5 p-6">
            <div className="flex flex-col gap-5">
              <div className="flex justify-between gap-5 ">
                <div className="w-full">
                  <InputTitle title="Job Title" />
                  <CustomSelect
                    name="job"
                    placeHolder="job title"
                    options={storeJobs || []}
                    defaultValue={employeeFormData.job || ""}
                    handleChange={(value) => handleChange("job", value)}
                    setSelectValue={() => {}}
                  />
                </div>
                <div className="w-full">
                  <InputTitle title="WorkStation" />
                  <CustomSelect
                    name="workStation"
                    placeHolder="workStation"
                    options={storeWorkstations || []}
                    defaultValue={employeeFormData.workStation || ""}
                    handleChange={(value) => handleChange("workStation", value)}
                    setSelectValue={() => {}}
                  />
                </div>
              </div>

              <div className="flex justify-between gap-5 ">
                <div className="w-full">
                  <InputTitle title="Working Days" />
                  <CustomInputCheck
                    type="number"
                    name="workingDays"
                    placeHolder="Working Days"
                    defaultValue={employeeFormData.workingDays || ""}
                    onChange={(value) => handleChange("workingDays", value)}
                    required
                  />
                </div>
                <div className="w-full">
                  <InputTitle title="Working Hours" />
                  <CustomInputCheck
                    type="number"
                    name="workingHours"
                    placeHolder="Working Hours"
                    defaultValue={employeeFormData.workingHours || ""}
                    onChange={(value) => handleChange("workingHours", value)}
                    required
                  />
                </div>
              </div>

              <div className="flex justify-between gap-5 ">
                <div className="w-full">
                  <InputTitle title="Shifts" />
                  <CustomSelect
                    name="shift"
                    placeHolder="shift"
                    options={storeShifts || []}
                    defaultValue={employeeFormData.shift || ""}
                    handleChange={(value) => handleChange("shift", value)}
                    setSelectValue={() => {}}
                  />
                </div>
                <div className="w-full">
                  <InputTitle title="WorkType" />
                  <CustomSelect
                    name="workType"
                    placeHolder="workType"
                    options={workTypeOptions || []}
                    defaultValue={employeeFormData.workType || ""}
                    handleChange={(value) => handleChange("workType", value)}
                    setSelectValue={() => {}}
                  />
                </div>
              </div>
              <div>
                <InputTitle title="is Active" />

                {isActive ? (
                  <FaToggleOn
                    className="h-7 w-7 text-green-500"
                    onClick={(e) => handleToggle(e)}
                  />
                ) : (
                  <FaToggleOff
                    className="h-7 w-7 text-red-500"
                    onClick={(e) => handleToggle(e)}
                  />
                )}
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default TabContent2;
