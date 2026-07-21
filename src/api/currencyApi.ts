import api from "./axios";

import type {
  ApiResponse,
} from "../types/api";

import type {
  CurrencyMap,
  ConversionResult,
  HistoricalConversionResult,
} from "../types/currency";

export async function getCurrencies() {
  const response =
    await api.get<ApiResponse<CurrencyMap>>(
      "/currency/currencies"
    );

  return response.data.data;
}

export async function convertCurrency(
  from: string,
  to: string,
  amount: number
) {
  const response =
    await api.get<ApiResponse<ConversionResult>>(
      "/currency/convert",
      {
        params: {
          from,
          to,
          amount,
        },
      }
    );

  return response.data.data;
}

export async function historicalConversion(
  from: string,
  to: string,
  amount: number,
  date: string
) {
  const response =
    await api.get<
      ApiResponse<HistoricalConversionResult>
    >("/currency/historical", {
      params: {
        from,
        to,
        amount,
        date,
      },
    });

  return response.data.data;
}