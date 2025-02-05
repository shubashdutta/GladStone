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
}
