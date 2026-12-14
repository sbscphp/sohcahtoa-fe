"use client";

import { notifications } from "@mantine/notifications";
import type { ApiError, ApiResponse } from "@/app/_lib/api/client";
import { useGetExportData } from "@/app/_lib/api/hooks";

export function saveBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

/**
 * Runs a server-side CSV export and saves the returned file as
 * `<filenamePrefix>-YYYY-MM-DD.csv`. Shows a notification if the request fails.
 */
export function useCsvExport(
  request: () => Promise<Blob>,
  { filenamePrefix, errorTitle }: { filenamePrefix: string; errorTitle: string }
) {
  return useGetExportData(request, {
    onSuccess: (csvBlob) => {
      const dateStamp = new Date().toISOString().slice(0, 10);
      saveBlob(csvBlob, `${filenamePrefix}-${dateStamp}.csv`);
    },
    onError: (error) => {
      const apiResponse = (error as unknown as ApiError).data as ApiResponse | undefined;
      notifications.show({
        title: errorTitle,
        message:
          apiResponse?.error?.message ??
          error.message ??
          "Unable to export at the moment. Please try again.",
        color: "red",
      });
    },
  });
}
