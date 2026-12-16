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
  disabled?: boolean;
  setContinentId?: (value: string) => void;
  handleChange?: (val: string) => void;
  onValueChange?: (value: string) => void;
  setSelectValue?: any;
}

const CustomSelect: React.FC<Props> = ({
  defaultValue,
  name,
  placeHolder,
  style,
  options,
  setContinentId,
  required,
  disabled,
  handleChange,
  onValueChange,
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

    onValueChange?.(selectedOption);

    if (handleChange) {
      handleChange(selectedOption);
      setSelectValue(selectedOption);
    }

    if (setContinentId) {
      setContinentId(selectedOption);
      setSelectValue(selectedOption);
    }
  };


  return (
    <div className="w-full flex flex-col gap-2">
      <div
        className={`${
          style ? "w-full" : "w-auto"
        } flex flex-col h-fit rounded-md  pr-2`}
      >
        <select
          defaultValue={defaultValue}
          disabled={disabled}
          className={`w-full outline-none py-3 pl-4 rounded-md   border border-[#CACACA]
           text-sm text-slate-500 `}
          {...register(`${name}`, {
            required: required ? "This field is required" : false,
          })}
          onChange={onChange}
        >
          <option value="" hidden>
            {placeHolder}
          </option>
          {options?.map((item) => (
            <option
              value={item.value}
              key={item.value}
              selected={item.value === defaultValue}
            >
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

export default CustomSelect;