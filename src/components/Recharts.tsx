// components/SingleGeneCharts.tsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import type { CSVRow } from "../hooks/useFetch";

// interface GeneData {
//   ensembl: string;
//   geneSymbol: string;
//   name: string;
//   biotype: string;
//   chromosome: string;
//   start: number;
//   end: number;
//   length: number;
// }

interface SingleGeneChartsProps {
  gene: CSVRow | null;
}

// Define types for chart data
interface LengthComparisonData {
  type: string;
  length: number;
  color: string;
}

interface PositionData {
  position: string;
  value: number;
}

// interface BiotypeDistribution {
//   name: string;
//   value: number;
//   color: string;
// }

const Recharts: React.FC<SingleGeneChartsProps> = ({ gene }) => {
  // Data for gene length comparison (mock data for context)
  const lengthComparisonData: LengthComparisonData[] = [
    // { type: "Your Gene", length: gene.length, color: "#0088FE" },
    { type: "Average Gene", length: 30000, color: "#00C49F" },
    { type: "Short Gene", length: 5000, color: "#FFBB28" },
    { type: "Long Gene", length: 150000, color: "#FF8042" },
  ];

  const biotypeDistribution = [
    { name: gene!["Biotype"], value: 40 },
    { name: "Protein Coding", value: 35 },
    { name: "Other", value: 25 },
  ];

  // Data for chromosome position
  const positionData: PositionData[] = [
    { position: "Start", value: Number(gene!["Seq region start"]) || 0 },
    { position: "End", value: Number(gene!["Seq region end"]) || 0 },
    // { position: "Length", value: gene!["Seq region length"] || 0 },
  ];

  //   const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  // Fixed Pie chart label function with proper typing
  //   const renderCustomizedLabel = ({
  //     cx,
  //     cy,
  //     midAngle,
  //     innerRadius,
  //     outerRadius,
  //     percent,
  //   }: {
  //     cx: number;
  //     cy: number;
  //     midAngle: number;
  //     innerRadius: number;
  //     outerRadius: number;
  //     percent: number;
  //     name: string;
  //   }) => {
  //     const RADIAN = Math.PI / 180;
  //     const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  //     const x = cx + radius * Math.cos(-midAngle * RADIAN);
  //     const y = cy + radius * Math.sin(-midAngle * RADIAN);

  //     return (
  //       <text
  //         x={x}
  //         y={y}
  //         fill="white"
  //         textAnchor={x > cx ? "start" : "end"}
  //         dominantBaseline="central"
  //         fontSize={12}
  //         fontWeight="bold"
  //       >
  //         {`${(percent * 100).toFixed(0)}%`}
  //       </text>
  //     );
  //   };

  return (
    <div>
      <h2 style={{ marginBottom: "10px", color: "#333" }}>
        Gene Details: {gene!["Gene symbol"] || gene!["Ensembl ID"]}
      </h2>
      <p style={{ color: "#666", marginBottom: "30px", fontStyle: "italic" }}>
        {gene!["Name"]}
      </p>

      {/* Genomic Position Visualization */}
      <div>
        <h3 style={{ marginBottom: "15px", color: "#333" }}>
          Genomic Position
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={positionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="position" />
            <YAxis
              tickFormatter={(value: number) =>
                `${(value / 1000000).toFixed(1)}M`
              }
            />
            <Tooltip
              formatter={(value: number) => [
                `${Number(value).toLocaleString()} bp`,
                "Position",
              ]}
            />
            <Bar dataKey="value" fill="#8884d8" name="Base Pairs" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
      >
        {/* Gene Length Comparison */}
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "15px", color: "#333" }}>
            Gene Length Comparison
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={lengthComparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis
                tickFormatter={(value: number) =>
                  `${(value / 1000).toFixed(0)}K`
                }
                label={{
                  value: "Length (bp)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip
                formatter={(value: number) => [
                  `${Number(value).toLocaleString()} bp`,
                  "Length",
                ]}
              />
              <Bar dataKey="length" name="Gene Length">
                {lengthComparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Biotype Distribution */}
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "15px", color: "#333" }}>
            Biotype Context
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={biotypeDistribution}
                cx="50%"
                cy="50%"
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {biotypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={String(entry.name)} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Genomic Location Visualizer */}
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          marginTop: "20px",
        }}
      >
        <h3 style={{ marginBottom: "15px", color: "#333" }}>
          Chromosome Location
        </h3>
        {gene && <ChromosomeVisualizer gene={gene} />}
      </div>
    </div>
  );
};

// Chromosome visualizer component
const ChromosomeVisualizer: React.FC<{ gene: CSVRow }> = ({ gene }) => {
  const chromosomeLength = 250000000; // Approximate human chromosome length
  const geneStartPercent =
    (Number(gene!["Seq region start"]) / chromosomeLength) * 100;
  const geneWidthPercent =
    (((Number(gene!["Seq region end"]) || 0) -
      (Number(gene!["Seq region start"]) || 0)) /
      chromosomeLength) *
    100;

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}
      >
        <span style={{ fontWeight: "bold", marginRight: "10px" }}>
          Chromosome {gene.chromosome}:
        </span>
        <span style={{ color: "#666", fontSize: "14px" }}>
          {gene.start} - {gene.end} bp
        </span>
      </div>

      {/* Chromosome line */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "30px",
          backgroundColor: "#e0e0e0",
          borderRadius: "15px",
          marginBottom: "10px",
        }}
      >
        {/* Gene marker */}
        <div
          style={{
            position: "absolute",
            left: `${geneStartPercent}%`,
            width: `${Math.max(geneWidthPercent, 0.5)}%`, // Minimum width for visibility
            height: "100%",
            backgroundColor: "#0088FE",
            borderRadius: "15px",
            border: "2px solid #0066CC",
            boxSizing: "border-box",
          }}
          title={`${gene.geneSymbol || gene.ensembl}: ${gene.start} - ${
            gene.end
          } bp`}
        />
      </div>

      {/* Scale */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "12px",
          color: "#666",
        }}
      >
        <span>0 bp</span>
        <span>{Math.round(chromosomeLength / 2).toLocaleString()} bp</span>
        <span>{chromosomeLength.toLocaleString()} bp</span>
      </div>

      {/* Gene info below chromosome */}
      <div
        style={{
          textAlign: "center",
          marginTop: "15px",
          padding: "10px",
          backgroundColor: "#e6f7ff",
          borderRadius: "4px",
          border: "1px solid #91d5ff",
        }}
      >
        <strong>{gene.geneSymbol || gene.ensembl}</strong> • {gene.length} bp •{" "}
        {gene.biotype}
      </div>
    </div>
  );
};

export default Recharts;
