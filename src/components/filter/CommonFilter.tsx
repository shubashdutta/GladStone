import { FaPlus } from "react-icons/fa";
import Button from "../custom/Custombutton";
import { LuUpload } from "react-icons/lu";
import PermissionWrapper from "../../layout/PermissionWrapper";
import { useGetAllWorkstationWithClient } from "../../hooks/workstation.hook";
import AttendanceDurationModal from "../../pages/attendence/modal/AttendanceDurationModal";
import { useEffect, useState } from "react";
import useExportToExcel from "../../hooks/export/useExport";
import { useGetAllClient } from "../../hooks/client.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { useLocation } from "react-router-dom";
import { CommonFilterProps } from "../../interface/commonFilter.interface";
import { useGetAllCompany } from "../../hooks/company.hook";
import { ICompaniesResult } from "../../interface/company/company.interface";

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
  showCompany = false,
  loadFilterOptions = true,
  preventSearchSubmit = false,
  responsiveLayout = false,
  extraFilters,
}) => {
  const {
    globalClient,
    globalWorkstation,
    setGlobalClient,
    setGlobalWorkstation,
    globalCompany,
    setGlobalCompany,
    selectedMonth,
  } = useAuthContext();

  const { data: allClient } = useGetAllClient({
    limit: 100,
    page: 1,
    enabled: loadFilterOptions,
  });
  const { data: allCompany } = useGetAllCompany({
    limit: 100,
    page: 1,
    enabled: loadFilterOptions,
  });
  const { data: allWorkStationData, refetch: refetchWorkstation } =
    useGetAllWorkstationWithClient({
      limit: 100,
      page: 1,
      filter: globalClient,
      enabled: loadFilterOptions,
    });
  const location = useLocation();
  const { exportToExcel } = useExportToExcel();

  const [visible, setVisible] = useState(false);

  const onClose = () => setVisible(false);
  const handleModalOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setVisible(true);
  };
  const companyData = (allCompany?.companies?.results || []).map(
    (company: ICompaniesResult) => ({
      label: company?.companyName,
      value: company?._id,
    })
  );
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
    if (loadFilterOptions) {
      refetchWorkstation();
      setGlobalWorkstation(null);
    }
  }, [globalClient, refetchWorkstation, loadFilterOptions]);
  useEffect(() => {
    if (loadFilterOptions) {
      setGlobalClient("");
      setGlobalWorkstation(null);
    }
  }, [location.pathname, loadFilterOptions]);
  const handlExport = () => {
    const selectedCompany = companyData.find(
      (c: any) => c.value === globalCompany
    );
    const selectedWorkstation = workstationData.find(
      (w: any) => w.value === globalWorkstation
    );
    exportToExcel({
      headers,
      data: updated,
      fileName: fileName || "gladstone",
      companyDetails: {
        name: "Gladstone Hospitality Services LLC",
        address: "Deira, Dubai",
        ...(selectedCompany &&
          !globalWorkstation && {
            company: `Company: ${selectedCompany.label} ${
              selectedMonth ? `, ( ${selectedMonth} )` : ""
            }`,
          }),
        ...(selectedWorkstation && {
          workStation: `Workstation: ${selectedWorkstation.label} ${
            selectedMonth ? `, ( ${selectedMonth} )` : ""
          }`,
        }),
      },
    });
  };

  return (
    <div
      className={`w-full bg-tableColor rounded-t-xl ${
        responsiveLayout ? "min-w-0 overflow-x-visible" : "overflow-x-auto"
      }`}
      style={{
        scrollbarWidth: "thin",
      }}
    >
      <div className={responsiveLayout
        ? "px-5 py-3 flex flex-wrap items-center justify-between gap-3"
        : "px-5 py-3 flex flex-nowrap items-center justify-between gap-5"
      }>
        <div className={responsiveLayout
          ? "flex min-w-0 max-w-full flex-wrap items-center gap-3"
          : "flex flex-nowrap items-center gap-3"
        }>
          {showCSV && (
            <div
              className={`bg-white border border-[#bfc2c8] px-3 rounded-lg h-8 flex items-center justify-center shrink-0 ${responsiveLayout ? "" : "mt-1"}`}
              onClick={handlExport}
            >
              <LuUpload className="text-xl text-secondaryText " />
            </div>
          )}
          {showExportButton && (
            <Button
              title=""
              component={<LuUpload className="text-xl text-secondaryText" />}
              type="button"
              styles="border border-[#bfc2c8] px-3 py-1 rounded-xl bg-white shrink-0 whitespace-nowrap"
              onClick={(e) => {
                e.stopPropagation();
                onExportButton?.();
              }}
            />
          )}

          {showSearch && (
            <form
              className={responsiveLayout ? "w-full sm:w-52" : "shrink-0 lg:pr-3"}
              action="#"
              method="GET"
              onSubmit={preventSearchSubmit ? (event) => event.preventDefault() : undefined}
            >
              <label htmlFor="users-search" className="sr-only">
                Search
              </label>
              <div className={responsiveLayout ? "relative w-full" : "relative mt-1 w-48 lg:w-52 xl:w-56"}>
                <input
                  type="text"
                  name="email"
                  id="users-search"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-1.5  form-input"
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
          {showCompany && (
            <>
              <div className={responsiveLayout ? "flex w-full items-center sm:w-auto" : "flex items-center shrink-0"}>
                <select
                  className={`bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-1.5 ${responsiveLayout ? "w-full sm:w-[150px]" : "w-[150px]"}`}
                  value={globalCompany}
                  style={{
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                  }}
                  onChange={(e) => {
                    setGlobalCompany(e.target.value);
                  }}
                >
                  <option value="">All Company </option>
                  {companyData?.map((company: any) => (
                    <option
                      key={company.value}
                      value={company.value}
                      style={{
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {company.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          {showWorkstation && (
            <>
              <div className={responsiveLayout ? "flex w-full items-center sm:w-auto" : "flex items-center shrink-0"}>
                <select
                  className={`bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-1.5 ${responsiveLayout ? "w-full sm:w-[150px]" : "w-[150px]"}`}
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
                <div className={responsiveLayout ? "flex w-full items-center sm:w-auto" : "flex items-center shrink-0"}>
                  <select
                    className={`bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-1.5 ${responsiveLayout ? "w-full sm:w-[150px]" : "w-[150px]"}`}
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
          {extraFilters}
        </div>
        <div className={responsiveLayout
          ? "flex max-w-full flex-wrap items-center gap-3"
          : "flex flex-nowrap items-center gap-3 h-10 shrink-0"
        }>
          {showExtraButton && (
            <Button
              title={extraButtonName!}
              onClick={(e) => {
                e.stopPropagation();
                onExtraButtonCLick?.();
              }}
              type="button"
              styles="bg-primary text-white px-2 py-0 rounded-xl flex items-center gap-2 text-sm h-10"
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
                styles="bg-primary text-white px-2 py-0 rounded-xl flex items-center gap-2 text-sm h-10"
              />
            )}
          </PermissionWrapper>
          {showRadioButton && (
            <PermissionWrapper permissions={permissions || []}>
              <div className="flex gap-3 justify-end items-center">
                <Button
                  title="Present All Employees"
                  type="button"
                  styles="bg-green-500 text-white text-xs flex items-center justify-center rounded-md py-2 w-auto h-10 "
                  onClick={onPresentClick} // Trigger Present Function
                />
              </div>
            </PermissionWrapper>
          )}
          {showDuration && (
            <PermissionWrapper permissions={permissions || []}>
              <Button
                title="Duration"
                onClick={(e) => handleModalOpen(e)}
                type="button"
                styles="bg-primary text-white px-3 py-1 rounded-xl flex items-center gap-2 text-sm h-10"
              />
            </PermissionWrapper>
          )}
        </div>

        {/* date picker for start date and end date */}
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
