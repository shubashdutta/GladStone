import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

interface Props {
  defaultValue?: string[];
  name: string;
  style?: boolean;
  required?: boolean;
  choiceData: string[]; // Accepting an array of strings
}

const CustomCheckbox: React.FC<Props> = ({
  name,
  style,
  required,
  choiceData,
  defaultValue = [], // Default value for the checkboxes
}) => {
  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext();

  const [selectedOptions, setSelectedOptions] = useState<string[]>(defaultValue);

  useEffect(() => {
    const currentValues = getValues(name);
    if (currentValues && defaultValue) {
      setSelectedOptions(currentValues);
    } else {
      setValue(name, defaultValue);
      setSelectedOptions(defaultValue);
    }
  }, [defaultValue, name, getValues, setValue]);

  const isChecked = (itemName: string) => selectedOptions.includes(itemName);

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked, value } = e.target;

    setSelectedOptions((prevOptions) => {
      const updatedOptions = checked
        ? [...prevOptions, value]
        : prevOptions.filter((option) => option !== value);

      setValue(name, updatedOptions); // Update form state
      return updatedOptions;
    });
  };

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    const updatedOptions = checked ? choiceData : [];
    setSelectedOptions(updatedOptions);
    setValue(name, updatedOptions);
  };

  const allSelected = selectedOptions.length === choiceData.length;

  return (
    <div className="w-full flex flex-col gap-2">
      <label className="flex items-center">
        <input
          type="checkbox"
          className="mr-2"
          checked={allSelected}
          onChange={handleSelectAllChange}
        />
        Select All
      </label>
      <div
        className={`${
          style ? "w-full" : "w-auto"
        } grid sm:grid-cols-1 md:grid-cols-4 grid-cols-4 h-fit rounded-md pr-2`}
      >
        {choiceData.map((item) => (
          <label key={item} className="flex items-center">
            <input
              type="checkbox"
              value={item}
              className="mr-2"
              {...register(name, {
                required: required ? "At least one option is required" : false,
              })}
              checked={isChecked(item)}
              onChange={handleCheckboxChange}
            />
            {item}
          </label>
        ))}
      </div>
      {errors[name] && (
        <span className="text-red-500 text-sm">
          {errors[name]?.message?.toString()}
        </span>
      )}
    </div>
  );
};

export default CustomCheckbox;
