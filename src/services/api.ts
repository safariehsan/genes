import axios from "axios";

export interface GTExGeneInfo {
  chromosome: string;
  dataSource: string;
  description: string;
  end: number;
  entrezGeneId: number;
  gencodeId: string;
  gencodeVersion: string;
  geneStatus: string;
  geneSymbol: string;
  geneSymbolUpper: string;
  geneType: string;
  genomeBuild: string;
  start: number;
  strand: string;
  tss: number;
}

export interface GTExGeneExpression {
  tissueSiteDetailId: string;
  ontologyId: string;
  datasetId: string;
  gencodeId: string;
  geneSymbol: string;
  unit: string;
  subsetGroup: string;
}

export interface GTExApiResponse {
  data: GTExGeneInfo[];
}

class Api {
  private baseURL = "https://gtexportal.org/api/v2";

  async searchGene(geneId: string): Promise<GTExGeneInfo | null> {
    try {
      const response = await axios.get<GTExApiResponse>(
        `${this.baseURL}/reference/geneSearch`,
        {
          params: {
            geneId: geneId,
          },
          timeout: 10000,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.data.data && response.data.data.length > 0) {
        return response.data.data[0];
      }

      return null;
    } catch (error) {
      console.error("GTEx API Error:", error);
      throw this.handleError(error);
    }
  }

  async getGeneExpression(geneId: string): Promise<GTExGeneExpression | null> {
    try {
      const response = await axios.get<GTExApiResponse>(
        `${this.baseURL}/expression/geneExpression`,
        {
          params: {
            gencodeId: geneId,
          },
          timeout: 10000,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.data.data && response.data.data.length > 0) {
        return response.data.data[0];
      }

      return null;
    } catch (error) {
      console.error("GTEx API Error:", error);
      throw this.handleError(error);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private handleError(error: any): Error {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        return new Error(
          `GTEx API Error: ${error.response.status} - ${error.response.statusText}`
        );
      } else if (error.request) {
        return new Error("GTEx API: No response received from server");
      }
    }
    return new Error("GTEx API: Unknown error occurred");
  }
}

export const api = new Api();
