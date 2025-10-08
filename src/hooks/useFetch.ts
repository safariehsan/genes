import { useState, useEffect, useCallback, useMemo } from "react";
import Papa from "papaparse";

export interface CSVRow {
  [key: string]: string | number | boolean | null;
}

interface UseCSVDataResult {
  data: CSVRow[];
  headers: string[];
  loading: boolean;
  error: string | null;
  totalRows: number;
  loadPage: (page: number, pageSize: number) => Promise<void>;
  currentPage: number;
  totalPages: number;
}

export const useFetch = (url: string, pageSize: number): UseCSVDataResult => {
  const [data, setData] = useState<CSVRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalRows, setTotalRows] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const getCSVMetadata = useCallback(async (): Promise<{
    headers: string[];
    totalRows: number;
  }> => {
    return new Promise((resolve, reject) => {
      let rowCount = 0;
      let csvHeaders: string[] = [];

      Papa.parse(url, {
        download: true,
        header: true,
        skipEmptyLines: true,
        step: (results) => {
          rowCount++;
          // Capture headers from first row
          if (rowCount === 1 && results.meta.fields) {
            csvHeaders = results.meta.fields;
          }
        },
        complete: () => {
          resolve({ headers: csvHeaders, totalRows: rowCount - 1 }); // -1 for header row
        },
        error: (error: Error) => {
          reject(error);
        },
      });
    });
  }, [url]);

  // Load specific page data
  const loadPage = useCallback(
    async (page: number, pageSize: number): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const startRow = (page - 1) * pageSize;
        const pageData: CSVRow[] = [];
        let currentRow = 0;

        await new Promise<void>((resolve, reject) => {
          Papa.parse(url, {
            download: true,
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true,
            step: (results) => {
              currentRow++;

              // Skip header row and rows before our target page
              if (currentRow === 1 || currentRow <= startRow + 1) {
                return;
              }

              // Add rows for current page
              if (results.data && pageData.length < pageSize) {
                pageData.push(results.data as CSVRow);
              }

              // Stop when we have enough rows
              if (pageData.length >= pageSize) {
                resolve();
                return false; // Stop parsing
              }
            },
            complete: () => {
              resolve(); // Reached end of file
            },
            error: (error: Error) => {
              reject(error);
            },
          });
        });

        setData(pageData);
        setCurrentPage(page);
        setLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
        setLoading(false);
      }
    },
    [url]
  );

  // Initialize - load metadata and first page
  useEffect(() => {
    const initialize = async (): Promise<void> => {
      try {
        setLoading(true);

        // Get metadata first
        const metadata = await getCSVMetadata();
        setHeaders(metadata.headers);
        setTotalRows(metadata.totalRows);

        // Load first page
        await loadPage(1, pageSize);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load CSV");
        setLoading(false);
      }
    };

    initialize();
  }, [url, getCSVMetadata, loadPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(totalRows / 50); // Assuming 50 items per page
  }, [totalRows]);

  return {
    data,
    headers,
    loading,
    error,
    totalRows,
    loadPage,
    currentPage,
    totalPages,
  };
};
