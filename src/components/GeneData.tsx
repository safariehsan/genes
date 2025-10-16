import React, { useEffect } from "react";
import { useInfo } from "../hooks/useInfo";
import { useExpression } from "../hooks/useExpression";
import Loading from "./Loading";

interface GeneComponentProps {
  geneId?: string;
}

const GeneData: React.FC<GeneComponentProps> = ({ geneId }) => {
  const { geneInfo, loading, error } = useInfo(geneId || "");
  const { geneExpression } = useExpression(geneInfo?.gencodeId || "");

  useEffect(() => {
    console.log("geneEx: ", geneExpression);
  }, [geneExpression]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      {/* Loading State */}
      {loading && <Loading />}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
          <p className="text-red-800 font-medium">Error:</p>
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Gene Information Display */}
      {geneInfo && !loading && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-md font-bold text-blue-800 mb-2">
              {geneInfo?.geneSymbol} - {geneInfo?.geneType}
            </h3>
            <p className="text-blue-700 text-sm">{geneInfo?.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <InfoItem label="Gene Symbol" value={geneInfo?.geneSymbol} />
            <InfoItem label="Ensembl ID" value={geneInfo?.gencodeId} />
            <InfoItem
              label="Entrez Gene ID"
              value={geneInfo.entrezGeneId?.toString()}
            />
            <InfoItem label="Chromosome" value={geneInfo?.chromosome} />
            <InfoItem label="Strand" value={geneInfo?.strand} />
            <InfoItem label="Gene Type" value={geneInfo?.geneType} />
            <InfoItem
              label="Start Position"
              value={geneInfo?.start.toLocaleString()}
            />
            <InfoItem
              label="End Position"
              value={geneInfo?.end.toLocaleString()}
            />
            <InfoItem label="TSS" value={geneInfo?.tss.toLocaleString()} />
            <InfoItem label="Genome Build" value={geneInfo?.genomeBuild} />
            <InfoItem
              label="GENCODE Version"
              value={geneInfo?.gencodeVersion}
            />
            <InfoItem label="Data Source" value={geneInfo?.dataSource} />
            {geneInfo?.geneStatus && (
              <InfoItem label="Gene Status" value={geneInfo?.geneStatus} />
            )}
          </div>

          {/* Genomic Location Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Genomic Location Summary</h4>
            <p className="text-sm text-gray-600">
              Located on {geneInfo?.chromosome}, {geneInfo?.strand} strand •
              Position: {geneInfo?.start.toLocaleString()} -{" "}
              {geneInfo?.end.toLocaleString()} • Length:{" "}
              {(geneInfo?.end - geneInfo?.start).toLocaleString()} bp
            </p>
          </div>
        </div>
      )}

      {/* No Results */}
      {!geneInfo && !loading && !error && geneId && (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <div className="text-2xl mb-2">🔍</div>
          <p>
            No gene found with ID: <strong>{geneId}</strong>
          </p>
          <p className="text-sm mt-2">
            Try using gene symbols (EGFR) or Ensembl IDs (ENSG00000146648.17)
          </p>
        </div>
      )}
    </div>
  );
};

const InfoItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="bg-white border border-gray-200 rounded-lg p-3">
    <dt className="text-sm font-medium text-gray-500 mb-1">{label}</dt>
    <dd className="text-gray-900 font-mono text-sm">{value}</dd>
  </div>
);

export default GeneData;
