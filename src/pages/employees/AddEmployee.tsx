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
import TabContent4 from "../../components/employees/data/TabContent4";

type FormDataValue = string | number | boolean;

const AddEmployee: React.FC = () => {
  const [passportFiles, setPassportFiles] = useState<File[]>([]);
  const [emiratesFiles, setEmiratesFiles] = useState<File[]>([]);
  const navigate = useNavigate();
  const [entryPermitFiles, setEntryPermitFiles] = useState<File[]>([]);
  const [joiningDate, setJoiningDate] = useState({
    year: 2024,
    month: 7,
    day: 29,
  });
  const [entryPermitIssueDate, setEntryPermitIssueDate] = useState({
    year: 2024,
    month: 7,
    day: 29,
  });
  const [entryPermitExpiryDate, setEntryPermitExpiryDate] = useState({
    year: 2024,
    month: 7,
    day: 29,
  });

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
    client: "",
    entryPermitId: "",
    vendor: "",
    vendorBranch: "",
    molPersonId: "",
    accountNumber: "",
    bankName: "",
    iban: "",
    bankRoutingCode: "",
    cv: "",
    contract: "",
    jobDetailsDoc: "",
    passport: {
      issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
      expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
    },
    visaId: "",
    emirateId: {
      issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
      expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
    },
    entryPermit: {
      arrivalDate: `${entryPermitIssueDate.year}-${entryPermitIssueDate.month}-${entryPermitIssueDate.day}`,
      expiryDate: `${entryPermitExpiryDate.year}-${entryPermitExpiryDate.month}-${entryPermitExpiryDate.day}`,
    },
    joiningDate: `${joiningDate.year}-${joiningDate.month}-${joiningDate.day}`,

    basicSalary: 0,
    workingHours: 0,
    workingDays: 0,
    workType: "",
    allowance: [],
    equipments: [],
  });
  const handleJoiningDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setJoiningDate(date);
  };
  const handleEntryPermitIssueDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setEntryPermitIssueDate(date);
  };

  const handleEntryPermitExpiryDateChange = (date: {
    year: number;
    month: number;
    day: number;
  }) => {
    setEntryPermitExpiryDate(date);
  };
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
  const [cvFiles, setCvFiles] = useState<File[]>([]);
  const [contractFiles, setContractFiles] = useState<File[]>([]);
  const [jobDetaiisDocFiles, setJobDetaiisDocFiles] = useState<File[]>([]);
  const [highlights, setHighlights] = useState<{ data: string }[]>([]);
  const [allowances, setAllowances] = useState<
    { title: string; amount: string }[]
  >([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const tabs = [{ label: "1" }, { label: "2" }, { label: "3" }, { label: "4" }];
  const [currentTabIndex, setCurrentTabIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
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
        formData.append("client", employeeFormData.client);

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
        formData.append("joiningDate", employeeFormData.joiningDate);

        const optionalFields: Array<keyof typeof employeeFormData> = [
          "visaId",
          "vendor",
          "vendorBranch",
          "molPersonId",
          "accountNumber",
          "bankName",
          "iban",
          "bankRoutingCode",
        ];
        optionalFields.forEach((field) => {
          const val = employeeFormData[field];
          if (!checkIfEmpty(val)) {
            formData.append(field, String(val).trim());
          }
        });

        const entryPermitData = {
          arrivalDate: `${entryPermitIssueDate.year}-${entryPermitIssueDate.month}-${entryPermitIssueDate.day}`,
          expiryDate: `${entryPermitExpiryDate.year}-${entryPermitExpiryDate.month}-${entryPermitExpiryDate.day}`,
          idNumber: employeeFormData.entryPermitId,
        };
        formData.append("entryPermit", JSON.stringify(entryPermitData));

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

        if (!checkIfEmpty(employeeFormData.emiratesId)) {
          formData.append("emirateId", JSON.stringify(emirateData));
        }

        highlights.forEach((equipment) => {
          formData.append(`equipments`, equipment.data);
        });

        allowances.forEach((allowance) => {
          formData.append(`allowance`, JSON.stringify(allowance));
        });
        entryPermitFiles.forEach((file) => {
          formData.append("entryPermitDocuments", file);
        });
        emiratesFiles.forEach((file) => {
          formData.append("emirateIdDocuments", file);
        });

        passportFiles.forEach((file) => {
          formData.append("passportDocuments", file);
        });
        if (cvFiles.length > 0) {
          cvFiles.forEach((file) => {
            formData.append("cv", file);
          });
        }

        if (contractFiles.length > 0) {
          contractFiles.forEach((file) => {
            formData.append("contract", file);
          });
        }

        if (jobDetaiisDocFiles.length > 0) {
          jobDetaiisDocFiles.forEach((file) => {
            formData.append("jobDetailsDoc", file);
          });
        }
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
          entryPermitExpiryDate={entryPermitExpiryDate}
          entryPermitIssueDate={entryPermitIssueDate}
          onEntryPermitExpiryDateChange={handleEntryPermitExpiryDateChange}
          onEntryPermitIssueDateChange={handleEntryPermitIssueDateChange}
          entryPermitFiles={entryPermitFiles}
          setEntryPermitFiles={setEntryPermitFiles}
        />
        <TabContent2
          handleChange={handleChange}
          employeeFormData={employeeFormData}
          isActive={isActive}
          setIsActive={setIsActive}
          joiningDate={joiningDate}
          onJoiningDateChange={handleJoiningDateChange}
        />
        <TabContent3
          handleChange={handleChange}
          employeeFormData={employeeFormData}
          highlights={highlights}
          setHighlights={setHighlights}
          allowances={allowances}
          setAllowances={setAllowances}
        />
        <TabContent4
          contractFiles={contractFiles}
          cvFiles={cvFiles}
          setContractFiles={setContractFiles}
          setCvFiles={setCvFiles}
          jobDetaiisDocFiles={jobDetaiisDocFiles}
          setJobDetaiisDocFiles={setJobDetaiisDocFiles}
          handleChange={handleChange}
          employeeFormData={employeeFormData}
          setEmiratesFiles={setEmiratesFiles}
          emiratesFiles={emiratesFiles}
          onEmiratesIssueDateChange={handleEmiratesIssueDateChange}
          onEmiratesExpiryDateChange={handleEmiratesExpiryDateChange}
          emiratesIssuedDate={emiratesIssueDate}
          emiratesExpiredDate={emiratesExpiryDate}
        />
      </CustomTabs>
    </div>
  );
};

export default AddEmployee;
