import axios from "axios";
import type { ApiError } from "../types/api";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.data) {
      const apiError = error.response.data as ApiError;

      return Promise.reject(new Error(apiError.message));
    }

    if (error.code === "ECONNABORTED") {
      return Promise.reject(
        new Error("Request timed out.")
      );
    }

    if (!error.response) {
      return Promise.reject(
        new Error(
          "Unable to connect to the server."
        )
      );
    }

    return Promise.reject(
      new Error("Something went wrong.")
    );
  }
);

export default api;