export interface IVatRoot {
  success: boolean;
  result: IVatResult[];
}

export interface IVatResult {
  totalVatAmount: number;
  vatDetails: IVatDetail[];
}

export interface IVatDetail {
  payableVat: number;
  receivableVat: number;
  totalVat: number;
  date: string;
  year: number;
  month: number;
}
