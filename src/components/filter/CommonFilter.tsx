import { FaPlus } from "react-icons/fa";
import Button from "../custom/Custombutton";
import { LuUpload } from "react-icons/lu";
import PermissionWrapper from "../../layout/PermissionWrapper";
import { useGetAllWorkstationWithClient } from "../../hooks/workstation.hook";
import AttendanceDurationModal from "../modal/attendance/AttendanceDurationModal";
import { useEffect, useState } from "react";
import useExportToExcel from "../../hooks/export/useExport";
import { useGetAllClient } from "../../hooks/client.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { useLocation } from "react-router-dom";

interface CommonFilterProps {
  buttonName?: string;
  extraButtonName?: string;
  searchPlaceHolder: string;
  onAddBtnClick?: () => void;
  showExtraButton?: boolean;
  showButton?: boolean;
  showRadioButton?: boolean;
  onExtraButtonCLick?: () => void;
  onSearchChange?: (val: string) => void;
  searchValue?: string;
  showSearch?: boolean;
  permissions?: string[];
  showExportButton?: boolean;
  onExportButton?: () => void;
  updated?: any;
  headers?: any[];
  showCSV?: boolean;
  fileName?: string;
  onPresentClick?: () => void;
  onAbsentClick?: () => void;
  onOffClick?: () => void;
  showWorkstation?: boolean;
  showDuration?: boolean;
}

const CommonFilter: React.FC<CommonFilterProps> = ({
  buttonName,
  showExtraButton = false,
  searchPlaceHolder,
  showRadioButton,
  onAddBtnClick,
  showButton = false,
  extraButtonName,
  onExtraButtonCLick,
  onSearchChange,
  searchValue,
  showSearch,
  permissions,
  showExportButton,
  onExportButton,
  updated,
  headers,
  showCSV,
  fileName = "gladstone",
  onPresentClick,

  showDuration,
  showWorkstation = true,
}) => {
  const {
    globalClient,
    globalWorkstation,
    setGlobalClient,
    setGlobalWorkstation,
  } = useAuthContext();

  const { data: allClient } = useGetAllClient({
    limit: 100,
    page: 1,
  });
  const { data: allWorkStationData, refetch: refetchWorkstation } =
    useGetAllWorkstationWithClient({
      limit: 100,
      page: 1,
      filter: globalClient,
    });
  const location = useLocation();
  const { exportToExcel } = useExportToExcel();

  const [visible, setVisible] = useState(false);

  const onClose = () => setVisible(false);
  const handleModalOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setVisible(true);
  };
  const clientData = (allClient?.clients?.results || []).map(
    (clients: any) => ({
      label: clients?.clientName,
      value: clients?._id,
    })
  );
  const workstationData = (
    allWorkStationData?.workstations?.results || []
  )?.map((work: any) => ({
    label: work?.name,
    value: work?._id,
  }));

  useEffect(() => {
    refetchWorkstation();
    setGlobalWorkstation(null);
  }, [globalClient, refetchWorkstation]);
  useEffect(() => {
    setGlobalClient("");
    setGlobalWorkstation(null);
  }, [location.pathname]);
  const handlExport = () => {
    exportToExcel({
      headers,
      data: updated,
      fileName: fileName || "gladstone",
      companyDetails: {
        name: "Gladstone",
        address: "Dubai,UAE",
        branch: "Dubai",
      },
    });
  };

  return (
    <div
      className="w-full overflow-x-auto bg-tableColor rounded-t-xl"
      style={{
        scrollbarWidth: "thin",
      }}
    >
      <div className=" px-5 py-5 flex md:justify-between gap-10 ">
        <div className="flex  space-x-5">
          {showCSV && (
            // <CSVLink
            //   data={updated}
            //   headers={headers}
            //   filename={fileName || "gladstone.csv"}
            // >
            <div
              className="bg-white border border-[#bfc2c8] px-3 py-2 rounded-lg mt-1"
              onClick={handlExport}
            >
              <LuUpload className="text-2xl text-secondaryText " />
            </div>
            // </CSVLink>
          )}
          {showExportButton && (
            <Button
              title=""
              component={<LuUpload className="text-2xl text-secondaryText" />}
              type="button"
              styles="border border-[#bfc2c8] px-3 py-2 rounded-xl bg-white"
              onClick={(e) => {
                e.stopPropagation();
                onExportButton?.();
              }}
            />
          )}
          {/* <Button
            title=""
            component={<FaFilter className="text-2xl text-secondaryText" />}
            type="button"
            styles="border px-3 py-2 rounded-xl border-[#bfc2c8] bg-white"
          /> */}
          {/* <label className="text-sm lg:min-w-96 mx-9 flex items-center border shadow px-3 py-0 rounded-xl bg-white">
            <CiSearch className="text-2xl text-[#868fa0] " />
            <input
              type="text"
              placeholder={searchPlaceHolder}
              className="bg-transparent md:w-full p-2 rounded-md outline-none placeholder-text-black placeholder:text-md  md:h-auto text-md w-[300px]"
            />
          </label> */}
          {showSearch && (
            <form className="lg:pr-3" action="#" method="GET">
              <label htmlFor="users-search" className="sr-only">
                Search
              </label>
              <div className="relative mt-1 lg:w-64 xl:w-80">
                <input
                  type="text"
                  name="email"
                  id="users-search"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5  form-input"
                  placeholder={searchPlaceHolder}
                  value={searchValue}
                  onChange={(e) => {
                    if (onSearchChange) {
                      onSearchChange(e.target.value);
                    }
                  }}
                />
              </div>
            </form>
          )}
          {showWorkstation && (
            <>
              <div className="flex items-center">
                <select
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-[150px] p-2.5"
                  value={globalClient}
                  style={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                  }}
                  onChange={(e) => {
                    setGlobalClient(e.target.value);
                  }}
                >
                  <option value="">All Client </option>
                  {clientData?.map((clients: any) => (
                    <option
                      key={clients.value}
                      value={clients.value}
                      style={{
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {clients.label}
                    </option>
                  ))}
                </select>
              </div>
              {globalClient?.length > 0 && (
                <div className="flex items-center">
                  <select
                    className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-[150px] p-2.5"
                    value={globalWorkstation}
                    style={{
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}
                    onChange={(e) => {
                      setGlobalWorkstation(e.target.value);
                    }}
                  >
                    <option value="">Select a workstation</option>
                    {workstationData?.map((workstation: any) => (
                      <option
                        key={workstation.value}
                        value={workstation.value}
                        style={{
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {workstation.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}
        </div>
        <div className="flex gap-5">
          {showExtraButton && (
            <Button
              title={extraButtonName!}
              onClick={(e) => {
                e.stopPropagation();
                onExtraButtonCLick?.();
              }}
              type="button"
              styles="bg-primary text-white px-2 py-0 rounded-xl flex items-center gap-2 text-sm"
            />
          )}
          <PermissionWrapper permissions={permissions || []}>
            {showButton && (
              <Button
                title={buttonName!}
                component={<FaPlus className="" />}
                onClick={(e) => {
                  e.stopPropagation();
                  onAddBtnClick?.();
                }}
                type="button"
                styles="bg-primary text-white px-2 py-0 rounded-xl flex items-center gap-2 text-sm"
              />
            )}
          </PermissionWrapper>
        </div>
        {showRadioButton && (
          <PermissionWrapper permissions={permissions || []}>
            <div className="flex gap-3 justify-end items-center">
              <Button
                title="Present All Employees"
                type="button"
                styles="bg-green-500 text-white text-xs flex items-center justify-center rounded-md py-2 w-auto h-8"
                onClick={onPresentClick} // Trigger Present Function
              />
              {/* <Button
                title="Absent"
                type="button"
                styles="bg-red-500 text-white text-xs flex items-center justify-center rounded-md py-2 w-16 "
                onClick={onAbsentClick} // Trigger Absent Function
              />
              <Button
                title="Off"
                type="button"
                styles="bg-yellow-500 text-white text-xs flex items-center justify-center rounded-md py-2 w-16 "
                onClick={onOffClick} // Trigger Off Function
              /> */}
            </div>
          </PermissionWrapper>
        )}
        {/* date picker for start date and end date */}
        {showDuration && (
          <Button
            title="Duration"
            onClick={(e) => handleModalOpen(e)}
            type="button"
            styles="bg-primary text-white px-3 py-3 rounded-xl flex items-center gap-2 text-sm"
          />
        )}
      </div>
      <AttendanceDurationModal
        onClose={onClose}
        setVisible={setVisible}
        visible={visible}
      />
    </div>
  );
};

export default CommonFilter;
