import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { GTExGeneInfo } from "../services/api";

export const useInfo = (geneId: string) => {
  const [geneInfo, setGeneInfo] = useState<GTExGeneInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGeneInfo = async () => {
      if (!geneId?.trim()) {
        setGeneInfo(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const info = await api.searchGene(geneId);
        setGeneInfo(info);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch gene information from GTEx"
        );
        setGeneInfo(null);
      } finally {
        setLoading(false);
      }
    };

    fetchGeneInfo();
  }, [geneId]);

  return { geneInfo, loading, error };
};
