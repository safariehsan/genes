import React from "react";
import type { CSVRow } from "../hooks/useFetch";
import { VegaEmbed } from "react-vega";
import type { VisualizationSpec } from "vega-embed";

const Vega = ({ gene }: { gene: CSVRow | null }) => {
  const spec: VisualizationSpec = {
    width: 400,
    height: 200,
    mark: "point",
    encoding: {
      x: { field: "Chromosome", type: "nominal" },
      y: { field: "Seq region start", type: "quantitative" },
      color: { field: "Biotype", type: "nominal" },
    },
    data: {
      values: [
        {
          Chromosome: gene?.Chromosome,
          "Seq region start": gene?.["Seq region start"],
          "Seq region end": gene?.["Seq region end"],
          Biotype: gene?.Biotype,
        },
      ],
    },
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-2">
        Gene Location: {gene!["Gene symbol"]} ({gene!["Chromosome"]})
      </h2>
      <VegaEmbed spec={spec} />
    </div>
  );
};

export default Vega;
