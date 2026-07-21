export interface HistoryItem {
  id: string;

  from: string;

  to: string;

  amount: number;

  convertedAmount: number;

  rate: number;

  timestamp: string;

  historical: boolean;

  date?: string;
}