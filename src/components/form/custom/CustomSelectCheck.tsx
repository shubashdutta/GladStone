import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

export interface Option {
  value: string;
  label: string;
}

interface Props {
  defaultValue?: string;
  name: string;
  placeHolder: string;
  style?: boolean;
  options?: Option[];
  required?: boolean;
  handleChange?: (val: string) => void; // Optional onChange prop
  setSelectValue?: (value: string) => void; // Function to set select value
}

const CustomSelectCheck: React.FC<Props> = ({
  defaultValue,
  name,
  placeHolder,
  style,
  options,
  required,
  handleChange,
  setSelectValue,
}) => {
  const {
    register,
    formState: { errors },
    setValue,
  } = useFormContext();

  useEffect(() => {
    if (defaultValue) {
      setValue(name, defaultValue);
    }
  }, [defaultValue, name, setValue]);

  const onChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.value;
    setValue(name, selectedOption); // Update react-hook-form value

    // Call handleChange if provided
    if (handleChange) {
      handleChange(selectedOption);
    }

    // Call setSelectValue if provided
    if (setSelectValue) {
      setSelectValue(selectedOption);
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className={`flex flex-col h-fit rounded-md pr-2 ${style ? "w-full" : "w-auto"}`}>
        <select
          defaultValue={defaultValue}
          className="w-full outline-none py-3 pl-4 rounded-md bg-white border border-[#CACACA] text-sm text-slate-500"
          {...register(name, { required: required ? "This field is required" : false })}
          onChange={onChange}
        >
          <option value="" hidden>
            {placeHolder}
          </option>
          {options?.map((item) => (
            <option value={item.value} key={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      {errors[name] && (
        <span className="text-red-500 text-sm">
          {errors[name]?.message?.toString()}
        </span>
      )}
    </div>
  );
};

export default CustomSelectCheck;
