import React from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";
import { useExpression } from "../hooks/useExpression";
import type { CSVGeneInfo } from "../interfaces";
import { useInfo } from "../hooks/useInfo";

const Plotly = ({ gene }: { gene: CSVGeneInfo }) => {
  const { geneInfo } = useInfo(gene!["Ensembl"] || "");
  const { geneExpression: expressionData } = useExpression(
    geneInfo?.gencodeId || ""
  );
  const safeExpressionData = expressionData || {
    data: [],
    tissueSiteDetailId: "Unknown",
    ontologyId: "",
    datasetId: "",
    gencodeId: "",
    geneSymbol: "Unknown",
    unit: "TPM",
    subsetGroup: null,
  };

  const dataPoints = safeExpressionData.data;
  const tissue = safeExpressionData.tissueSiteDetailId;
  const geneSymbol = safeExpressionData.geneSymbol;
  // Calculate statistics
  const mean = dataPoints!.reduce((a, b) => a + b, 0) / dataPoints!.length;
  const sortedData = [...dataPoints!].sort((a, b) => a - b);
  const median = sortedData[Math.floor(sortedData.length / 2)];
  const min = Math.min(...dataPoints!);
  const max = Math.max(...dataPoints!);

  // Properly typed Plotly data
  const plotData: Partial<Data>[] = [
    {
      type: "violin",
      y: dataPoints,
      name: `${geneSymbol} - ${tissue}`,
      box: {
        visible: true,
        width: 0.2,
      },
      meanline: {
        visible: true,
      },
      points: "outliers", // Plotly types are strict about this
      pointpos: -1.8,
      jitter: 0.1,
      scalemode: "count",
      side: "positive",
      hoveron: "points+kde",
      marker: {
        size: 4,
        opacity: 0.6,
        color: "#1f77b4",
      },
      line: {
        color: "#1f77b4",
        width: 2,
      },
      fillcolor: "#aec7e8",
      opacity: 0.8,
    },
  ];

  // Properly typed layout
  const layout: Partial<Layout> = {
    title: {
      text: `${geneSymbol} Expression in ${tissue}`,
      font: { size: 20, family: "Arial, sans-serif" },
    },
    yaxis: {
      title: {
        text: "Expression Level (TPM)",
        font: { size: 14 },
      },
      gridcolor: "#f0f0f0",
      zeroline: false,
      rangemode: "tozero",
    },
    xaxis: {
      showticklabels: false,
      title: {
        text: "Distribution",
        font: { size: 14 },
      },
    },
    margin: { t: 80, r: 30, b: 80, l: 80 },
    paper_bgcolor: "white",
    plot_bgcolor: "#fafafa",
    showlegend: false,
    height: 550,
    annotations: [
      {
        x: 0.5,
        y: -0.15,
        xref: "paper",
        yref: "paper",
        text: `Dataset: ${expressionData?.datasetId} | Unit: ${expressionData?.unit}`,
        showarrow: false,
        font: { size: 12, color: "#666" },
        xanchor: "center",
      },
    ],
  };

  //   const config = {
  //     displayModeBar: true,
  //     displaylogo: false,
  //     modeBarButtonsToRemove: ["pan2d", "lasso2d", "select2d"],
  //     responsive: true,
  //   };

  return (
    <div className="gene-expression-chart">
      {/* Statistics Summary */}
      <div
        className="chart-stats"
        style={{
          marginBottom: "20px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "10px",
          border: "1px solid #e9ecef",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "15px",
        }}
      >
        <StatCard label="Gene" value={geneSymbol || "N/A"} />
        <StatCard label="Tissue" value={tissue || "N/A"} />
        <StatCard
          label="Samples"
          value={dataPoints?.length.toString() || "0"}
        />
        <StatCard label="Mean TPM" value={mean?.toFixed(4) || "0.0000"} />
        <StatCard label="Median TPM" value={median?.toFixed(4) || "0.0000"} />
        <StatCard
          label="Range"
          value={`${min?.toFixed(4)} - ${max?.toFixed(4)}`}
        />
      </div>

      {/* Plot */}
      <Plot
        data={plotData}
        layout={layout}
        // config={config}
        style={{ width: "100%", height: "100%" }}
      />

      {/* Additional Info */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#e8f4fd",
          borderRadius: "8px",
          fontSize: "14px",
          color: "#055a8c",
        }}
      >
        <strong>Dataset Info:</strong> {expressionData?.datasetId} |
        <strong> Gene ID:</strong> {expressionData?.gencodeId} |
        <strong> Ontology:</strong> {expressionData?.ontologyId}
      </div>
    </div>
  );
};

// Helper component for statistics
const StatCard: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div
    style={{
      textAlign: "center",
      padding: "12px",
      backgroundColor: "white",
      borderRadius: "6px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    }}
  >
    <div
      style={{
        fontSize: "12px",
        color: "#666",
        fontWeight: "bold",
        marginBottom: "5px",
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: "16px",
        color: "#333",
        fontWeight: "bold",
        fontFamily: "monospace",
      }}
    >
      {value}
    </div>
  </div>
);

export default Plotly;
