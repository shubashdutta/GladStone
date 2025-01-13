import { GiPassport } from "react-icons/gi";
import { CiMedicalCase } from "react-icons/ci";
import Button from "../../custom/Custombutton";
import { FaFileDownload } from "react-icons/fa";
import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";

interface Props {
  data: any;
}
const VisaCompliance: React.FC<Props> = ({ data }) => {
  // const handleDownload = async (link: string, fileName: string) => {
  //   try {
  //     const anchor = document.createElement("a");
  //     anchor.href = link;
  //     anchor.setAttribute("download", fileName);
  //     document.body.appendChild(anchor);
  //     anchor.click();
  //     document.body.removeChild(anchor);
  //     window.URL.revokeObjectURL(link);
  //   } catch (error) {
  //     console.error("Download failed", error);
  //   }
  // };

  return (
    <>
      <div className="grid grid-cols-2  gap-x-20 gap-y-7 py-10">
        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit">
          <span className="flex justify-between">
            <h2 className="text-sm text-primaryText">Passport</h2>
            <p className="text-xs text-primary">
              Passport No.{getValue(data, "legalDocuments.passport.idNumber")}
            </p>
          </span>
          <div className="flex">
            <div className="flex gap-10 ">
              <div className="bg-white  w-16 h-16 flex justify-center items-center rounded-xl ">
                <GiPassport className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-3 ">
                <span className=" text-sm w-[200px] whitespace-nowrap">
                  Issue Date :
                  <span className="text-secondaryText ">
                    {formatDate(
                      getValue(data, "legalDocuments.passport.issueDate")
                    )}
                  </span>
                </span>
                <span className=" text-sm ">
                  Expiry Date :
                  <span className="text-sm text-secondaryText">
                    {formatDate(
                      getValue(data, "legalDocuments.passport.expiryDate")
                    )}{" "}
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(data, "legalDocuments.passport.documents[0]")}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit">
          <span className="text-sm text-primaryText">
            <h2 className="text-sm text-primaryText">Medical Approval</h2>
          </span>
          <div className="flex">
            <div className="flex gap-10">
              <div className="bg-white   w-16 h-16  flex justify-center items-center rounded-xl ">
                <CiMedicalCase className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Approval Date:
                  <span className="text-secondaryText">14 Jan 2024</span>
                </span>
                <span className="text-sm w-[200px] whitespace-nowrap ">
                  Expiry Date:{" "}
                  <span className="text-secondaryText">14 Jan 2024</span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(
                    data,
                    "legalDocuments.medicalApproval.documents[0]"
                  )}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit">
          <span className="flex justify-between">
            <h2 className="text-sm text-primaryText">Visa</h2>
            <p className="text-xs text-primary">Visa No. 8374892904</p>
          </span>
          <div className="flex">
            <div className="flex gap-10">
              <div className="bg-white  w-16 h-16 flex justify-center items-center rounded-xl ">
                <GiPassport className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Arrival Date:
                  <span className="text-secondaryText"> 14 Jan 2021</span>
                </span>
                <span className="text-sm w-[200px] whitespace-nowrap ">
                  Expiry Date:{" "}
                  <span className="text-secondaryText">14 Jan 2024</span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(data, "legalDocuments.visa.documents[0]")}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit">
          <span className="flex justify-between">
            <h2 className="text-sm text-primaryText">Medical Insurance</h2>
          </span>
          <div className="flex">
            <div className="flex gap-10">
              <div className="bg-white  w-16 h-16 flex justify-center items-center rounded-xl ">
                <GiPassport className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Insurance Date:{" "}
                  <span className="text-secondaryText text-xs">
                    14 Jan 2024
                  </span>
                </span>
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Expiry Date:
                  <span className="text-secondaryText text-xs">
                    14 Jan 2024
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(
                    data,
                    "legalDocuments.medicalInsurance.documents[0]"
                  )}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit ">
          <span className="flex justify-between">
            <h2 className="text-sm text-primaryText">Work Permit</h2>
            <p className="text-xs text-primary ">Permit No. 8374892904</p>
          </span>
          <div className="flex">
            <div className="flex gap-10">
              <div className="bg-white  w-16 h-16 flex justify-center items-center rounded-xl ">
                <GiPassport className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Contract Type:{" "}
                  <Button
                    title={"Limited"}
                    styles="border rounded-xl text-xs bg-secondary text-white  py-1"
                  />
                </span>
                <span className="text-sm w-[200px] whitespace-nowrap ">
                  Card Type:{" "}
                  <span className="text-secondaryText text-xs">
                    Pre approval
                  </span>
                </span>
                <span className=" text-sm ">
                  Card No.:{" "}
                  <span className="text-secondaryText text-xs">990894</span>
                </span>
                <span className=" test-sm ">
                  Expiry Date:{" "}
                  <span className="text-secondaryText text-xs">
                    14 Jan 2024
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(
                    data,
                    "legalDocuments.workPermit.documents[0]"
                  )}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6 bg-card shadow-sm rounded-2xl w-full h-fit">
          <span className="flex justify-between">
            <h2 className="text-sm text-primaryText">Emirates ID</h2>
            <p className="text-xs text-primary">
              <Button
                title={"Dubai"}
                styles="text-xs bg-secondary rounded-3xl py-0 text-white px-5"
              />
              {"  "}Emirates ID No.{" "}
              {getValue(data, "legalDocuments.emirateId.idNumber")}
            </p>
          </span>
          <div className="flex">
            <div className="flex gap-10">
              <div className="bg-white  w-16 h-16 flex justify-center items-center rounded-xl ">
                <GiPassport className="text-5xl text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm w-[200px] whitespace-nowrap">
                  Issued Date:{" "}
                  <span className="text-secondaryText text-xs">
                    {formatDate(
                      getValue(data, "legalDocuments.emirateId.issueDate")
                    )}
                  </span>
                </span>
                <span className=" test-sm w-[200px] whitespace-nowrap">
                  Expiry Date:{" "}
                  <span className="text-secondaryText text-xs">
                    {formatDate(
                      getValue(data, "legalDocuments.emirateId.expiryDate")
                    )}
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a
                  download={"passport"}
                  target="_blank"
                  href={getValue(data, "legalDocuments.emirateId.documents[0]")}
                >
                  <FaFileDownload className="text-primary w-10 h-auto" />{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VisaCompliance;
