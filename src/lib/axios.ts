import type { AxiosError } from "axios";
import axios from 'axios';

const apiClient = axios.create({
  baseURL: "http://localhost:4000/v1", 
  
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        const axiosError = error as AxiosError<{ message?: string }>;

        const status = axiosError.response?.status;
        const message =
            axiosError.response?.data?.message ??
            axiosError.message ??
            "Unknown API error";

        console.error("API ERROR:", { status, message });

        return Promise.reject(axiosError);
    }
);

export default apiClient;