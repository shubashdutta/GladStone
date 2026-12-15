import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Endpoints } from "@/api/endpoints";
import { AUTH_COOKIE_CONFIG, BASE_URL } from "@/constants/common";
import { getCookie } from "@/utils/cookie";
import { parseApiError } from "@/helper/error";
import { showErrorMessage, showSuccessMessage } from "@/utils/toast";

export interface DownloadWpsSifParams {
  date: string;
  company: string;
}

const extractFileName = (
  contentDisposition: string | undefined,
  fallback: string
): string => {
  if (!contentDisposition) return fallback;
  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].replace(/["']/g, "").trim());
    } catch {
      // fall through to standard filename match
    }
  }
  const match = contentDisposition.match(/filename="?([^";]+)"?/i);
  return match?.[1]?.trim() || fallback;
};

const parseBlobError = async (error: unknown): Promise<string> => {
  if (axios.isAxiosError(error) && error.response?.data instanceof Blob) {
    try {
      const text = await error.response.data.text();
      if (text.trim().startsWith("{")) {
        const parsed = JSON.parse(text);
        return (
          parsed?.errorMessage ||
          parsed?.error?.message ||
          parsed?.message ||
          "Failed to download WPS SIF file"
        );
      }
      if (text.trim()) return text.trim();
    } catch {
      return "Failed to download WPS SIF file";
    }
  }
  return parseApiError(error);
};

export const fetchAndDownloadWpsSif = async ({
  date,
  company,
}: DownloadWpsSifParams): Promise<void> => {
  const token = getCookie(AUTH_COOKIE_CONFIG.userAccessToken);
  const fullUrl = `${BASE_URL}/${Endpoints.PAYROLL.WPS_SIF}`;

  try {
    const response = await axios.get<Blob>(fullUrl, {
      params: { date, company },
      headers: {
        Accept: "text/plain",
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
      withCredentials: true,
    });

    const fallbackName = `wps-${company}-${date}.SIF`;
    const fileName = extractFileName(
      response.headers?.["content-disposition"],
      fallbackName
    );

    const blob = new Blob([response.data], {
      type: "text/plain;charset=utf-8",
    });
    const objectUrl = URL.createObjectURL(blob);

    try {
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = fileName;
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

export const useDownloadWpsSif = () =>
  useMutation<void, Error, DownloadWpsSifParams>({
    mutationFn: fetchAndDownloadWpsSif,
    onSuccess: () => {
      showSuccessMessage("WPS SIF file downloaded");
    },
    onError: (error) => {
      showErrorMessage(
        error instanceof Error ? error.message : "Failed to download WPS SIF"
      );
    },
  });
