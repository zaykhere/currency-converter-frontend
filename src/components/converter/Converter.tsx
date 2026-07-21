import { useState } from "react";
import { v4 as uuid } from "uuid";
import toast from "react-hot-toast";

import {
  convertCurrency,
  historicalConversion,
} from "../../api/currencyApi";

import { useCurrencies } from "../../hooks/useCurrencies";

import { saveHistory } from "../../services/history.service";

import Loader from "../common/Loader";
import ErrorAlert from "../common/ErrorAlert";

import AmountInput from "./AmountInput";
import CurrencySelect from "./CurrencySelect";
import SwapButton from "./SwapButton";
import DateInput from "./DateInput";
import ConvertButton from "./ConvertButton";
import ResultCard from "./ResultCard";

import type {
  ConversionResult,
  HistoricalConversionResult,
} from "../../types/currency";
import HistoricalToggle from "./HistoricalToggle";

interface ConverterForm {
  amount: number | "";
  from: string;
  to: string;
  historical: boolean;
  date: string;
}

export default function Converter() {
  const {
    currencies,
    loading,
    error,
  } = useCurrencies();

  const [form, setForm] =
    useState<ConverterForm>({
      amount: "",
      from: "USD",
      to: "EUR",
      historical: false,
      date: "",
    });

  const [converting, setConverting] =
    useState(false);

  const [apiError, setApiError] =
    useState("");

  const [result, setResult] =
    useState<
      ConversionResult |
      HistoricalConversionResult |
      null
    >(null);

  function update<K extends keyof ConverterForm>(
    key: K,
    value: ConverterForm[K]
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function swapCurrencies() {
    setForm((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  }

  function validate() {

    if (form.amount === "") {
      return "Please enter an amount.";
    }

    if (Number(form.amount) <= 0) {
      return "Amount must be greater than zero.";
    }

    if (form.from === form.to) {
      return "Please choose different currencies.";
    }

    if (
      form.historical &&
      !form.date
    ) {
      return "Please select a date.";
    }

    return "";
  }

  async function handleConvert() {

    const validation = validate();

    if (validation) {

      setApiError(validation);

      return;

    }

    setApiError("");

    setConverting(true);

    try {

      let response;

      if (form.historical) {

        response =
          await historicalConversion(
            form.from,
            form.to,
            Number(form.amount),
            form.date
          );

      } else {

        response =
          await convertCurrency(
            form.from,
            form.to,
            Number(form.amount)
          );

      }

      setResult(response);

      saveHistory({

        id: uuid(),

        from: response.from,

        to: response.to,

        amount: response.amount,

        convertedAmount:
          response.convertedAmount,

        rate: response.rate,

        timestamp: response.timestamp,

        historical:
          form.historical,

        date:
          form.historical
            ? form.date
            : undefined,

      });

      toast.success(
        "Conversion successful!"
      );

    } catch (err) {

      setApiError(
        (err as Error).message
      );

    } finally {

      setConverting(false);

    }

  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorAlert message={error} />;
  }

  return (
    <div
      className="card mx-auto"
      style={{
        maxWidth: 700,
      }}
    >
      <div className="card-body p-4">

        <h2 className="fw-bold mb-1">
          Currency Converter
        </h2>

        <p className="text-secondary mb-4">
          Real-time & historical currency conversion
        </p>

        <ErrorAlert
          message={apiError}
        />

        <AmountInput
          value={form.amount}
          onChange={(v) =>
            update("amount", v)
          }
        />

        <div className="row">

          <div className="col-md-5">

            <CurrencySelect
              label="From"
              currencies={currencies}
              value={form.from}
              onChange={(v) =>
                update("from", v)
              }
            />

          </div>

          <div className="col-md-2 d-flex align-items-end justify-content-center">

            <SwapButton
              onClick={
                swapCurrencies
              }
            />

          </div>

          <div className="col-md-5">

            <CurrencySelect
              label="To"
              currencies={currencies}
              value={form.to}
              onChange={(v) =>
                update("to", v)
              }
            />

          </div>

        </div>

        <HistoricalToggle
          checked={form.historical}
          onChange={(v) =>
            update(
              "historical",
              v
            )
          }
        />

        {form.historical && (

          <DateInput
            value={form.date}
            onChange={(v) =>
              update(
                "date",
                v
              )
            }
          />

        )}

        <ConvertButton
          loading={converting}
          handleConvert={handleConvert}
        />

        <ResultCard
          result={result}
        />

      </div>
    </div>
  );
}