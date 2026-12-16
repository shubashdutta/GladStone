import type { ReactNode } from "react";

export interface CommonFilterProps {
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
  showCompany?: boolean;
  loadFilterOptions?: boolean;
  preventSearchSubmit?: boolean;
  responsiveLayout?: boolean;
  extraFilters?: ReactNode;
}

export interface ICompany {
  id: string;
  name: string;
}

export interface IClient {
  id: string;
  name: string;
  companyId?: string;
}

export interface IWorkstation {
  id: string;
  name: string;
  clientId: string;
}
