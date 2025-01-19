export interface Root {
  success: boolean;
  shifts: Shifts;
}

export interface Shifts {
  totalPages: number;
  totalCount: number;
  currentPage: number;
  results: IOvertimeResult[];
}

export interface IOvertimeResult {
  _id: string;
  name: string;
  rate: number;
}
