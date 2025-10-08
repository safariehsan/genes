// hooks/useCSVData.ts
import { useState, useEffect } from "react";
import Papa from "papaparse";

export interface CSVRow {
  [key: string]: string | number | boolean | null;
}

interface UseCSVDataResult {
  data: CSVRow[];
  headers: string[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useFetch = (url: string): UseCSVDataResult => {
  const [data, setData] = useState<CSVRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadCSV = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to load CSV file: ${response.status}`);
      }

      const csvText = await response.text();

      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.errors.length > 0) {
            console.warn("Parsing warnings:", results.errors);
          }

          setHeaders(results.meta.fields || []);
          setData(results.data as CSVRow[]);
          setLoading(false);
        },
        error: (error: Error) => {
          throw new Error(`Parsing failed: ${error.message}`);
        },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCSV();
  }, [url]);

  return {
    data,
    headers,
    loading,
    error,
    refetch: loadCSV,
  };
};
