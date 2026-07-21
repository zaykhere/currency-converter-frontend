import {
  useEffect,
  useState,
} from "react";

import type {
  CurrencyMap,
} from "../types/currency";

import {
  getCurrencies,
} from "../api/currencyApi";

export function useCurrencies() {
  const [currencies, setCurrencies] =
    useState<CurrencyMap>({});

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function load() {
      try {
        const data =
          await getCurrencies();

        setCurrencies(data);
      } catch (err) {
        setError(
          (err as Error).message
        );
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return {
    currencies,
    loading,
    error,
  };
}