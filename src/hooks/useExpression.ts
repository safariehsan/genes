import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { GTExGeneExpression } from "../interfaces";

export const useExpression = (gencodeId: string) => {
  const [geneExpression, setGeneExpression] =
    useState<GTExGeneExpression | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGeneInfo = async () => {
      if (!gencodeId?.trim()) {
        setGeneExpression(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const expression = await api.getGeneExpression(gencodeId);
        setGeneExpression(expression);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch gene expression from GTEx"
        );
        setGeneExpression(null);
      } finally {
        setLoading(false);
      }
    };

    fetchGeneInfo();
  }, [gencodeId]);

  return { geneExpression, loading, error };
};
