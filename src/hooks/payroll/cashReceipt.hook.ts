import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Endpoints } from "@/api/endpoints";
import { AUTH_COOKIE_CONFIG, BASE_URL } from "@/constants/common";
import { getCookie } from "@/utils/cookie";
import { parseApiError } from "@/helper/error";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";

interface DownloadCashReceiptParams {
  id: string;
  fileName?: string;
}

const parseBlobError = async (error: unknown): Promise<string> => {
  if (
    axios.isAxiosError(error) &&
    error.response?.data instanceof Blob &&
    error.response.data.type.includes("application/json")
  ) {
    try {
      const text = await error.response.data.text();
      const parsed = JSON.parse(text);
      return (
        parsed?.errorMessage ||
        parsed?.error?.message ||
        parsed?.message ||
        "Failed to download cash receipt"
      );
    } catch {
      return "Failed to download cash receipt";
    }
  }
  return parseApiError(error);
};

export const fetchAndDownloadCashReceipt = async ({
  id,
  fileName,
}: DownloadCashReceiptParams): Promise<void> => {
  const token = getCookie(AUTH_COOKIE_CONFIG.userAccessToken);
  const fullUrl = `${BASE_URL}/${Endpoints.PAYROLL.CASH_RECEIPT(id)}`;

  try {
    const response = await axios.get<Blob>(fullUrl, {
      headers: {
        Accept: "application/pdf",
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
      withCredentials: true,
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const objectUrl = URL.createObjectURL(blob);

    try {
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = fileName || `cash-receipt-${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    }
  } catch (error) {
    throw new Error(await parseBlobError(error));
  }
};

export const useDownloadCashReceipt = () => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const mutation = useMutation<void, Error, DownloadCashReceiptParams>({
    mutationFn: async (params) => {
      setDownloadingId(params.id);
      try {
        await fetchAndDownloadCashReceipt(params);
      } finally {
        setDownloadingId(null);
      }
    },
    onSuccess: () => {
      showSuccessMessage("Cash receipt downloaded");
    },
    onError: (error) => {
      showErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to download cash receipt"
      );
    },
  });

  return {
    ...mutation,
    downloadingId,
  };
};
