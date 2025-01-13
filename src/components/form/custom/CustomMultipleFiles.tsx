import React, { Dispatch, SetStateAction, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { FaPlus, FaTrash, FaFile } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";

interface Props {
  required?: boolean;
  selectedFiles: File[];
  setSelectedFiles: Dispatch<SetStateAction<File[]>>;
}

const MultipleFile: React.FC<Props> = ({
  selectedFiles,
  setSelectedFiles,
  required = false,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  console.log(selectedFiles);
  const fileInputRefs = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    const files = event.target.files;
    if (files) {
      const newSelectedFiles = Array.from(files);
      setSelectedFiles((prevFiles) => [...prevFiles, ...newSelectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
  };

  const triggerFileInput = () => {
    if (fileInputRefs.current) {
      fileInputRefs.current.click();
    }
  };

  const inputProps = register("files", {
    required: required && "File is required",
  });

  return (
    <div className="flex flex-col gap-2">
      <input
        type="file"
        id="file"
        className="hidden"
        {...inputProps}
        ref={fileInputRefs}
        onChange={(event) => {
          handleFileChange(event);
          inputProps.onChange(event);
        }}
        multiple // Allow multiple file selection
      />
      <button
        type="button"
        className="flex justify-center items-center text-xs text-white rounded p-2 border border-dotted border-gray-600"
        onClick={(e) => {
          e.stopPropagation();
          triggerFileInput();
        }}
      >
        <FaPlus className="text-black" color="gray" size={22} />
        <span className="ml-2">Add Files</span>
      </button>

      {selectedFiles?.length > 0 && (
        <ul className="list-disc mt-2">
          {selectedFiles?.map((file, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-2 border rounded mt-1"
            >
              <div className="flex items-center">
                <FaFile className="mr-2" />
                <span className="">{file.name}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="text-red-500"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent closing the popup
                    removeFile(index);
                  }}
                >
                  <FaTrash />
                </button>
                <a href={`${selectedFiles}`} target="_blank">
                  <FaEye />
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}

      {errors.files && (
        <span className="text-red-500 text-sm">
          {errors.files.message?.toString()}
        </span>
      )}
    </div>
  );
};

export default MultipleFile;
