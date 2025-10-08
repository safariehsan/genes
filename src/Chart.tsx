import React from "react";
import ReactECharts from "echarts-for-react";
import type { CSVRow } from "./hooks/useFetch";

const Chart = ({ gene }: { gene: CSVRow | null }) => {
  const dataPoint = {
    name: gene!["Gene symbol"],
    value: [gene!["Chromosome"], gene!["Seq region start"]],
    biotype: gene!["Biotype"],
  };

  const option = {
    title: {
      text: `Gene Location: ${gene!["Gene symbol"]}`,
      left: "center",
    },
    tooltip: {
      formatter: () =>
        `<b>${gene!["Gene symbol"]}</b><br/>${gene!["Name"]}<br/>Chromosome: ${
          gene!["Chromosome"]
        }<br/>Start: ${gene!["Seq region start"]}<br/>End: ${
          gene!["Seq region end"]
        }<br/>Biotype: ${gene!["Biotype"]}`,
    },
    xAxis: {
      type: "category",
      name: "Chromosome",
      data: [gene?.Chromosome],
    },
    yAxis: {
      type: "value",
      name: "Genomic Start Position",
    },
    series: [
      {
        type: "scatter",
        data: [dataPoint],
        symbolSize: 20,
        itemStyle: {
          color: gene?.Biotype === "Protein Coding" ? "#3b82f6" : "#22c55e", // blue for coding
        },
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: 400 }} />;
};

export default Chart;
