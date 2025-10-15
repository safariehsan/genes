import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { GTExGeneExpression } from "../services/api";

export const useExpression = (genecodeId: string) => {
  const [geneExpression, setGeneExpression] =
    useState<GTExGeneExpression | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGeneInfo = async () => {
      if (!genecodeId?.trim()) {
        setGeneExpression(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const expression = await api.getGeneExpression(genecodeId);
        // console.log("expression: ", expression);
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
  }, [genecodeId]);

  return { geneExpression, loading, error };
};
