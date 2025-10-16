// list of all interfaces used in the project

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

export interface CSVGeneInfo {
  Ensembl: string;
  "Gene symbol": string;
  Name: string;
  Biotype: string;
  Chromosome: string;
  "Seq region start": number;
  "Seq region end": number;
}

export interface GTExGeneExpression {
  data: number[];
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

export interface GTExApiResponseExpression {
  data: GTExGeneExpression[];
}
