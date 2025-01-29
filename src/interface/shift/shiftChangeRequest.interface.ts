export interface IShiftChangeRequestsRoot {
  success: boolean;
  shiftChangeRequests: IShiftChangeRequests;
}

export interface IShiftChangeRequests {
  results: IShiftChangeRequestsResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IShiftChangeRequestsResult {
  _id: string;
  employeeName: string;
  passportId: string;
  currentShift: string;
  desiredShift: string;
  startDate: string;
  workStation: string;
  status: string;
}
