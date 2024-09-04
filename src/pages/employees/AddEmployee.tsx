import React, { useState } from "react";
import CustomTabs from "../../components/custom/tab/CustomTabs";
import TabContent1 from "../../components/employees/data/TabContent1";
import TabContent2 from "../../components/employees/data/TabContent2";
import TabContent3 from "../../components/employees/data/TabContent3";
import { useGetAllCompany } from "../../hooks/company.hook";
import { useAddEmployee } from "../../hooks/employee.hook";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";
import { useNavigate } from "react-router-dom";
import PATH from "../../constants/path";
import { checkIfEmpty } from "../../utils/validation";

type FormDataValue = string | number | boolean;

const AddEmployee: React.FC = () => {
  const [passportFiles, setPassportFiles] = useState<File[]>([]);
  const [emiratesFiles, setEmiratesFiles] = useState<File[]>([]);
  const navigate = useNavigate();

  const [passportIssueDate, setPassportIssueDate] = useState<{
    year: number;
    month: number;
    day: number;
  }>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [emiratesIssueDate, setEmiratesIssueDate] = useState<{
    year: number;
    month: number;
    day: number;
  }>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [passportExpiryDate, setPassportExpiryDate] = useState<{
    year: number;
    month: number;
    day: number;
  }>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [emiratesExpiryDate, setEmiratesExpiryDate] = useState<{
    year: number;
    month: number;
    day: number;
  }>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [employeeFormData, setEmployeeFormData] = useState({
    company: "",
    companyBranch: "",
    job: "",
    workStation: "",
    shift: "",
    name: "",
    email: "",
    contact: "",
    nationality: "",
    gender: "",
    passportId: "",
    emiratesId: "",
    passport: {
      issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
      expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
    },
    visaId: "",
    emirateId: {
      issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
      expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
    },
    basicSalary: 0,
    workingHours: 0,
    workingDays: 0,
    workType: "",
    allowance: [],
    equipments: [],
  });

  const handlePassportIssueDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setPassportIssueDate(date);
  };

  const handlePassportExpiryDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setPassportExpiryDate(date);
  };

  const handleEmiratesIssueDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setEmiratesIssueDate(date);
  };

  const handleEmiratesExpiryDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setEmiratesExpiryDate(date);
  };

  const [highlights, setHighlights] = useState<{ data: string }[]>([]);
  const [allowances, setAllowances] = useState<
    { title: string; amount: string }[]
  >([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const tabs = [{ label: "1" }, { label: "2" }, { label: "3" }];
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  const { mutateAsync: addEmployee, isPending } = useAddEmployee();

  const { data: allCompanyData } = useGetAllCompany({ page: 1, limit: 100 });

  const storeCompany: any = [];
  allCompanyData &&
    allCompanyData?.companies?.results?.map((item: any) => {
      const formatTourType = { label: item.companyName, value: item._id };
      storeCompany.push(formatTourType);
    });

  const handlePreview = () => {
    console.log("Previewing...");
  };

  const handleSubmit = async () => {
    if (currentTabIndex === tabs.length - 1) {
      try {
        const formData = new FormData();

        formData.append("company", employeeFormData.company);
        if (!checkIfEmpty(employeeFormData.companyBranch)) {
          formData.append("companyBranch", employeeFormData.companyBranch);
        }
        formData.append("job", employeeFormData.job);
        formData.append("workStation", employeeFormData.workStation);
        formData.append("shift", employeeFormData.shift);
        formData.append("profile", selectedImage as File);
        formData.append("name", employeeFormData.name);
        formData.append("email", employeeFormData.email);
        formData.append("contact", employeeFormData.contact);
        formData.append("nationality", employeeFormData.nationality);
        formData.append("gender", employeeFormData.gender);
        formData.append("visaId", employeeFormData.visaId);
        formData.append(
          "basicSalary",
          Number(employeeFormData.basicSalary).toString()
        );
        formData.append(
          "workingHours",
          Number(employeeFormData.workingHours).toString()
        );
        formData.append(
          "workingDays",
          Number(employeeFormData.workingDays).toString()
        );
        formData.append("workType", employeeFormData.workType);

        const passportData = {
          issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
          expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
          idNumber: employeeFormData.passportId,
        };

        formData.append("passport", JSON.stringify(passportData));

        const emirateData = {
          issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
          expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
          idNumber: employeeFormData.emiratesId,
        };

        formData.append("emirateId", JSON.stringify(emirateData));

        highlights.forEach((equipment) => {
          formData.append(`equipments`, equipment.data);
        });

        allowances.forEach((allowance) => {
          formData.append(`allowance`, JSON.stringify(allowance));
        });

        emiratesFiles.forEach((file) => {
          formData.append("emirateIdDocuments", file);
        });

        passportFiles.forEach((file) => {
          formData.append("passportDocuments", file);
        });
        const response = await addEmployee(formData);
        showSuccessMessage(getValue(response, "message"));
        navigate(`${PATH.employees}`);
      } catch (err) {
        showErrorMessage(getValue(err, "message"));
      }
    } else {
      console.log("");
    }
  };

  const handleChange = (name: string, value: FormDataValue) => {
    setEmployeeFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div>
      <h1 className="pl-8 pt-5 font-bold">Add Employee</h1>
      <CustomTabs
        tabs={tabs}
        handlePreview={handlePreview}
        handleSubmit={handleSubmit}
        setCurrentIndex={setCurrentTabIndex}
        isPending={isPending}
      >
        <TabContent1
          setSelectedImage={setSelectedImage}
          selectedImage={selectedImage}
          handleChange={handleChange}
          employeeFormData={employeeFormData}
          storeCompany={storeCompany}
          selectedFiles={passportFiles}
          setSelectedFiles={setPassportFiles}
          setEmiratesFiles={setEmiratesFiles}
          emiratesFiles={emiratesFiles}
          onPassportIssueDateChange={handlePassportIssueDateChange}
          onPassportExpiryDateChange={handlePassportExpiryDateChange}
          onEmiratesIssueDateChange={handleEmiratesIssueDateChange}
          onEmiratesExpiryDateChange={handleEmiratesExpiryDateChange}
          passportIssuedDate={passportIssueDate}
          passportExpiredDate={passportExpiryDate}
          emiratesIssuedDate={emiratesIssueDate}
          emiratesExpiredDate={emiratesExpiryDate}
        />
        <TabContent2
          handleChange={handleChange}
          employeeFormData={employeeFormData}
        />
        <TabContent3
          handleChange={handleChange}
          employeeFormData={employeeFormData}
          highlights={highlights}
          setHighlights={setHighlights}
          allowances={allowances}
          setAllowances={setAllowances}
        />
      </CustomTabs>
    </div>
  );
};

export default AddEmployee;
