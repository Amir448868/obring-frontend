export interface ReceiptItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Receipt {
  ticketNumber: string;
  date: string;
  time: string;
  merchant: string;
  total: number;
  items: ReceiptItem[];
  fileName: string;
  ocrResult : boolean;
  type?: string;
}