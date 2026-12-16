import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetSingleEmployeeDetails,
  useUpdateEmployeeDetails,
} from "../../hooks/employee.hook";
import { useGetAllCompany } from "../../hooks/company.hook";
import CustomTabs from "../../components/custom/tab/CustomTabs";
import TabContent1 from "../../components/employees/data/TabContent1";
import TabContent2 from "../../components/employees/data/TabContent2";
import TabContent3 from "../../components/employees/data/TabContent3";
import { showErrorMessage, showSuccessMessage } from "../../utils/toast";
import { getValue } from "../../utils/object";
import PATH from "../../constants/path";
import { checkIfEmpty } from "../../utils/validation";
import { getYearMonthDay } from "../../utils/date";
import TabContent4 from "../../components/employees/data/TabContent4";

// import TabContent4 from "../../components/employees/data/TabContent4";

type FormDataValue = string | number | boolean;

type Allowance = { _id?: string; title: string; amount: string };
type Equipment = { _id?: string; data: string };

type DateType = {
  year: number;
  month: number;
  day: number;
};

type DateDetails = {
  issueDate: string;
  expiryDate: string;
};

type EntryPermitDetails = {
  arrivalDate: string;
  expiryDate: string;
};

type EmployeeDetails = {
  company: string;
  companyBranch: string;
  job: string;
  workStation: string;
  shift: string;
  name: string;
  email: string;
  contact: string;
  nationality: string;
  gender: string;
  visaId: string;
  vendor: string;
  vendorBranch: string;
  molPersonId: string;
  accountNumber: string;
  bankName: string;
  iban: string;
  bankRoutingCode: string;
  basicSalary: number;
  workingHours: number;
  workingDays: number;
  workType: string;
  passportId: string;
  emiratesId: string;
  entryPermitId: string;
  allowance: Allowance[];
  equipments: Equipment[];
  passport: DateDetails;
  emirateIdDetails: DateDetails;
  passportNumber: string;
  joiningDate: string;
  entryPermit: EntryPermitDetails;
  client: string;
  cv: any;
  contract: any;
  jobDetailsDoc: any;
};

const EditEmployee: React.FC = () => {
  const [passportFiles, setPassportFiles] = useState<File[]>([]);
  const [emiratesFiles, setEmiratesFiles] = useState<File[]>([]);
  const [entryPermitFiles, setEntryPermitFiles] = useState<File[]>([]);
  const [cvFiles, setCvFiles] = useState<File[]>([]);
  const [contractFiles, setContractFiles] = useState<File[]>([]);
  const [jobDetaiisDocFiles, setJobDetaiisDocFiles] = useState<File[]>([]);
  const [joiningDate, setJoiningDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });
  const [entryPermitIssueDate, setEntryPermitIssueDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });
  const [entryPermitExpiryDate, setEntryPermitExpiryDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [passportIssueDate, setPassportIssueDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [emiratesIssueDate, setEmiratesIssueDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [passportExpiryDate, setPassportExpiryDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [emiratesExpiryDate, setEmiratesExpiryDate] = useState<DateType>({
    year: 2024,
    month: 7,
    day: 29,
  });

  const [employeeFormData, setEmployeeFormData] = useState<EmployeeDetails>({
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
    visaId: "",
    vendor: "",
    vendorBranch: "",
    molPersonId: "",
    accountNumber: "",
    bankName: "",
    iban: "",
    bankRoutingCode: "",
    entryPermitId: "",
    basicSalary: 0,
    workingHours: 0,
    workingDays: 0,
    workType: "",
    passportNumber: "",
    client: "",
    allowance: [],
    equipments: [],
    cv: "",
    contract: "",
    jobDetailsDoc: "",
    entryPermit: {
      arrivalDate: `${entryPermitIssueDate?.year}-${entryPermitIssueDate?.month}-${entryPermitIssueDate?.day}`,
      expiryDate: `${entryPermitExpiryDate?.year}-${entryPermitExpiryDate?.month}-${entryPermitExpiryDate?.day}`,
    },
    passport: {
      issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
      expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
    },
    emirateIdDetails: {
      issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
      expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
    },
    joiningDate: `${joiningDate.year}-${joiningDate.month}-${joiningDate.day}`,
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

  const [highlights, setHighlights] = useState<Equipment[]>([]);
  const [allowances, setAllowances] = useState<Allowance[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [singleEmployeeDetails, setSingleEmployeeDetails] = useState({});
  const tabs = [{ label: "1" }, { label: "2" }, { label: "3" }, { label: "4" }];
  const [currentTabIndex, setCurrentTabIndex] = useState(0);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isActive, setIsActive] = useState(true);
  const { mutateAsync: updateEmployee, isPending } = useUpdateEmployeeDetails();
  const { data: singleEmployee, isLoading } = useGetSingleEmployeeDetails(id!);
  const { data: allCompanyData } = useGetAllCompany({ page: 1, limit: 100 });

  useEffect(() => {
    setSingleEmployeeDetails(singleEmployee?.response?.employeeDetails);
  }, [singleEmployee]);
  const storeCompany: { label: string; value: string }[] = [];
  allCompanyData &&
    allCompanyData.companies.results.map((item: any) => {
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
        formData.append("job", employeeFormData.job);
        formData.append("workStation", employeeFormData.workStation);
        formData.append("shift", employeeFormData.shift);
        formData.append("name", employeeFormData.name);
        formData.append("email", employeeFormData.email);
        formData.append("contact", employeeFormData.contact);
        formData.append("nationality", employeeFormData.nationality);
        formData.append("gender", employeeFormData.gender);
        // formData.append("visaId", employeeFormData.visaId);
        formData.append("joiningDate", employeeFormData.joiningDate);
        formData.append("client", employeeFormData.client);
        formData.append("profile", selectedImage as File);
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
        formData.append("isActive", isActive.toString());
        if (employeeFormData.companyBranch) {
          formData.append("companyBranch", employeeFormData.companyBranch);
        }

        const optionalFields: Array<keyof EmployeeDetails> = [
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

        const passportData = {
          ...employeeFormData.passport,
          idNumber: employeeFormData.passportId,
          documents: passportFiles,
        };

        formData.append("passport", JSON.stringify(passportData));

        const emirateData = {
          ...employeeFormData.emirateIdDetails,
          idNumber: employeeFormData.emiratesId,
          documents: emiratesFiles,
        };
        const entryPermitData = {
          arrivalDate: `${entryPermitIssueDate.year}-${entryPermitIssueDate.month}-${entryPermitIssueDate.day}`,
          expiryDate: `${entryPermitExpiryDate.year}-${entryPermitExpiryDate.month}-${entryPermitExpiryDate.day}`,
          idNumber: employeeFormData.entryPermitId,
          documents: entryPermitFiles,
        };
        formData.append("entryPermit", JSON.stringify(entryPermitData));

        emiratesFiles.forEach((file) => {
          // Check if the file is a File object (not a URL)
          if (file instanceof File) {
            formData.append("emirateIdDocuments", file);
          }
        });
        entryPermitFiles.forEach((file) => {
          if (file instanceof File) {
            formData.append("entryPermitDocuments", file);
          }
        });
        passportFiles.forEach((file) => {
          // Check if the file is a File object (not a URL)
          if (file instanceof File) {
            formData.append("passportDocuments", file);
          }
        });
        if (cvFiles.length > 0) {
          cvFiles.forEach((file) => {
            if (file instanceof File) {
              formData.append("cv", file);
            }
          });
        }

        if (contractFiles.length > 0) {
          contractFiles.forEach((file) => {
            if (file instanceof File) {
              formData.append("contract", file);
            }
          });
        }

        if (jobDetaiisDocFiles.length > 0) {
          jobDetaiisDocFiles.forEach((file) => {
            if (file instanceof File) {
              formData.append("jobDetailsDoc", file);
            }
          });
        }

        formData.append("emirateId", JSON.stringify(emirateData));

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const cleanedAllowances =
          allowances && allowances.map(({ _id, ...rest }) => rest);
        allowances &&
          cleanedAllowances.forEach((allowance) => {
            formData.append("allowance[]", JSON.stringify(allowance));
          });

        highlights &&
          highlights.forEach((equipment) => {
            formData.append("equipments[]", JSON.stringify(equipment));
          });

        if (!id) {
          return;
        }
        console.log(formData);
        const response = await updateEmployee({ id: id, body: formData });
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

  useEffect(() => {
    if (!isLoading && singleEmployeeDetails) {
      const {
        year: entryPermitIssueYear,
        month: entryPermitIssueMonth,
        day: entryPermitIssueDay,
      } = getYearMonthDay(
        getValue(
          singleEmployeeDetails,
          "legalDocuments.entryPermit.arrivalDate"
        ) ||
          getValue(
            singleEmployeeDetails,
            "legalDocuments.entryPermit.issueDate"
          )
      );
      setEntryPermitIssueDate({
        year: entryPermitIssueYear,
        month: entryPermitIssueMonth,
        day: entryPermitIssueDay,
      });

      const {
        year: entryPermitExpiryYear,
        month: entryPermitExpiryMonth,
        day: entryPermitExpiryDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "legalDocuments.entryPermit.expiryDate")
      );

      // Set the entry permit expiry date
      setEntryPermitExpiryDate({
        year: entryPermitExpiryYear,
        month: entryPermitExpiryMonth,
        day: entryPermitExpiryDay,
      });
      const {
        year: passportIssueYear,
        month: passportIssueMonth,
        day: passportIssueDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "legalDocuments.passport.issueDate")
      );

      setPassportIssueDate({
        year: passportIssueYear,
        month: passportIssueMonth,
        day: passportIssueDay,
      });
      const {
        year: joiningYear,
        month: joiningMonth,
        day: joiningDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "personalDetails.joiningDate")
      );

      setJoiningDate({
        year: joiningYear,
        month: joiningMonth,
        day: joiningDay,
      });
      const {
        year: passportExpiryYear,
        month: passportExpiryMonth,
        day: passportExpiryDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "legalDocuments.passport.expiryDate")
      );

      setPassportExpiryDate({
        year: passportExpiryYear,
        month: passportExpiryMonth,
        day: passportExpiryDay,
      });

      const {
        year: emiratesIssueYear,
        month: emiratesIssueMonth,
        day: emiratesIssueDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "legalDocuments.emirateId.issueDate")
      );
      setEmiratesIssueDate({
        year: emiratesIssueYear,
        month: emiratesIssueMonth,
        day: emiratesIssueDay,
      });

      const {
        year: emiratesExpiryYear,
        month: emiratesExpiryMonth,
        day: emiratesExpiryDay,
      } = getYearMonthDay(
        getValue(singleEmployeeDetails, "legalDocuments.emirateId.expiryDate")
      );

      setEmiratesExpiryDate({
        year: emiratesExpiryYear,
        month: emiratesExpiryMonth,
        day: emiratesExpiryDay,
      });

      setEmployeeFormData((prevData) => ({
        ...prevData,
        company: getValue(
          singleEmployeeDetails,
          "employmentInformation.companyDetails._id"
        ),
        companyBranch: getValue(
          singleEmployeeDetails,
          "employmentInformation.companyDetails.branchName"
        ),
        job: getValue(
          singleEmployeeDetails,
          "employmentInformation.jobDetails._id"
        ),
        workStation: getValue(
          singleEmployeeDetails,
          "employmentInformation.workStationDetails._id"
        ),
        shift: getValue(
          singleEmployeeDetails,
          "employmentInformation.shiftDetails._id"
        ),
        name: getValue(singleEmployeeDetails, "personalDetails.name"),
        email: getValue(singleEmployeeDetails, "personalDetails.email") || "",
        contact:
          getValue(singleEmployeeDetails, "personalDetails.contact") || "",
        nationality:
          getValue(singleEmployeeDetails, "personalDetails.nationality") || "",
        gender: getValue(singleEmployeeDetails, "personalDetails.gender") || "",

        passportId: getValue(
          singleEmployeeDetails,
          "legalDocuments.passport.idNumber"
        ),
        emiratesId:
          getValue(
            singleEmployeeDetails,
            "legalDocuments.emirateId.idNumber"
          ) || "",
        client:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.clientDetails._id"
          ) || "",
        entryPermitId:
          getValue(
            singleEmployeeDetails,
            "legalDocuments.entryPermit.idNumber"
          ) || "",
        visaId:
          getValue(singleEmployeeDetails, "legalDocuments.visa.idNumber") ||
          getValue(singleEmployeeDetails, "visaId") ||
          "",
        vendor:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.vendorDetails._id"
          ) ||
          getValue(singleEmployeeDetails, "vendor._id") ||
          getValue(singleEmployeeDetails, "vendor") ||
          "",
        vendorBranch:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.vendorBranchDetails._id"
          ) ||
          getValue(singleEmployeeDetails, "vendorBranch._id") ||
          getValue(singleEmployeeDetails, "vendorBranch") ||
          "",
        molPersonId:
          getValue(singleEmployeeDetails, "personalDetails.molPersonId") ||
          getValue(singleEmployeeDetails, "molPersonId") ||
          "",
        accountNumber:
          getValue(singleEmployeeDetails, "bankDetails.accountNumber") ||
          getValue(singleEmployeeDetails, "personalDetails.accountNumber") ||
          getValue(singleEmployeeDetails, "accountNumber") ||
          "",
        bankName:
          getValue(singleEmployeeDetails, "bankDetails.bankName") ||
          getValue(singleEmployeeDetails, "bankName") ||
          "",
        iban:
          getValue(singleEmployeeDetails, "bankDetails.iban") ||
          getValue(singleEmployeeDetails, "iban") ||
          "",
        bankRoutingCode:
          getValue(singleEmployeeDetails, "bankDetails.bankRoutingCode") ||
          getValue(singleEmployeeDetails, "bankRoutingCode") ||
          "",
        basicSalary:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.workDetails.basicSalary"
          ) || 0,
        workingHours:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.workDetails.workingHours"
          ) || 0,
        workingDays:
          getValue(
            singleEmployeeDetails,
            "employmentInformation.workDetails.workingDays"
          ) || 0,

        workType: getValue(
          singleEmployeeDetails,
          "employmentInformation.workDetails.workType"
        ),
        allowance: getValue(
          singleEmployeeDetails,
          "employmentInformation?.workDetails?.allowance"
        ),
        equipments:
          getValue(
            singleEmployeeDetails,
            "employmentInformation?.workDetails?.equipments"
          ) || [],

        passport: {
          issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
          expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
        },
        emirateIdDetails: {
          issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
          expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
        },
        joiningDate: `${joiningDate.year}-${joiningDate.month}-${joiningDate.day}`,
        entryPermit: {
          arrivalDate: `${entryPermitIssueDate.year}-${entryPermitIssueDate.month}-${entryPermitIssueDate.day}`,
          expiryDate: `${entryPermitExpiryDate.year}-${entryPermitExpiryDate.month}-${entryPermitExpiryDate.day}`,
        },
      }));
      setHighlights(
        getValue(
          singleEmployeeDetails,
          "employmentInformation?.workDetails?.equipments"
        )
      );
      setAllowances(
        getValue(
          singleEmployeeDetails,
          "employmentInformation?.workDetails?.allowance"
        )
      );
    }
    setIsActive(getValue(singleEmployeeDetails, "personalDetails.isActive"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleEmployeeDetails, isLoading]);

  useEffect(() => {
    if (
      !checkIfEmpty(getValue(singleEmployeeDetails, "personalDetails.profile"))
    ) {
      setSelectedImage(
        getValue(singleEmployeeDetails, "personalDetails.profile")
      );
    }
    if (
      !checkIfEmpty(
        getValue(singleEmployeeDetails, "legalDocuments.passport.documents", [])
      )
    ) {
      setPassportFiles(
        getValue(singleEmployeeDetails, "legalDocuments.passport.documents", [])
      );
    }
    if (
      !checkIfEmpty(
        getValue(
          singleEmployeeDetails,
          "legalDocuments.emirateId.documents",
          []
        )
      )
    ) {
      setEmiratesFiles(
        getValue(
          singleEmployeeDetails,
          "legalDocuments.emirateId.documents",
          []
        )
      );
    }
    if (
      !checkIfEmpty(
        getValue(
          singleEmployeeDetails,
          "legalDocuments.entryPermit.documents",
          []
        )
      )
    ) {
      setEntryPermitFiles(
        getValue(
          singleEmployeeDetails,
          "legalDocuments.entryPermit.documents",
          []
        )
      );
    }
    if (
      !checkIfEmpty(getValue(singleEmployeeDetails, "personalDetails.cv", []))
    ) {
      setCvFiles([getValue(singleEmployeeDetails, "personalDetails.cv", [])]);
    }
    if (
      !checkIfEmpty(
        getValue(singleEmployeeDetails, "personalDetails.jobDetailsDoc", [])
      )
    ) {
      setJobDetaiisDocFiles([
        getValue(singleEmployeeDetails, "personalDetails.jobDetailsDoc", []),
      ]);
    }
    if (
      !checkIfEmpty(
        getValue(singleEmployeeDetails, "personalDetails.contract", [])
      )
    ) {
      setContractFiles([
        getValue(singleEmployeeDetails, "personalDetails.contract", []),
      ]);
    }
  }, [singleEmployeeDetails]);

  // Update employeeFormData when date states change
  useEffect(() => {
    setEmployeeFormData((prevData) => ({
      ...prevData,
      passport: {
        ...prevData.passport,
        issueDate: `${passportIssueDate.year}-${passportIssueDate.month}-${passportIssueDate.day}`,
        expiryDate: `${passportExpiryDate.year}-${passportExpiryDate.month}-${passportExpiryDate.day}`,
      },
      emirateIdDetails: {
        ...prevData.emirateIdDetails,
        issueDate: `${emiratesIssueDate.year}-${emiratesIssueDate.month}-${emiratesIssueDate.day}`,
        expiryDate: `${emiratesExpiryDate.year}-${emiratesExpiryDate.month}-${emiratesExpiryDate.day}`,
      },
      entryPermit: {
        ...prevData.entryPermit,
        arrivalDate: `${entryPermitIssueDate.year}-${entryPermitIssueDate.month}-${entryPermitIssueDate.day}`,
        expiryDate: `${entryPermitExpiryDate.year}-${entryPermitExpiryDate.month}-${entryPermitExpiryDate.day}`,
      },
      joiningDate: `${joiningDate.year}-${joiningDate.month}-${joiningDate.day}`,
    }));
  }, [
    passportIssueDate,
    passportExpiryDate,
    emiratesIssueDate,
    emiratesExpiryDate,
    entryPermitIssueDate,
    entryPermitExpiryDate,
  ]);

  return (
    <div>
      <h1 className="pl-8 pt-5 font-bold">Update Employee</h1>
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
          highlights={highlights || []}
          setHighlights={setHighlights}
          allowances={allowances || []}
          setAllowances={setAllowances}
        />
        <TabContent4
          contractFiles={contractFiles}
          setContractFiles={setContractFiles}
          jobDetaiisDocFiles={jobDetaiisDocFiles}
          setJobDetaiisDocFiles={setJobDetaiisDocFiles}
          cvFiles={cvFiles}
          setCvFiles={setCvFiles}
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

export default EditEmployee;
