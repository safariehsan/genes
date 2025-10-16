import { useState } from "react";
import Recharts from "./Recharts";
import Echarts from "./Echarts";
import Vega from "./Vega";
import Plotly from "./Plotly";
import type { CSVGeneInfo } from "../interfaces";

const Charts = ({ gene }: { gene: CSVGeneInfo }) => {
  const ChartLibrary = {
    ECHARTS: "echarts",
    RECHARTS: "recharts",
    VEGA_LITE: "vega_lite",
    PLOTLY: "plotly",
  } as const;

  type ChartLibrary = (typeof ChartLibrary)[keyof typeof ChartLibrary];
  const [selectedLibrary, setSelectedLibrary] = useState<ChartLibrary>(
    ChartLibrary.ECHARTS
  );
  return (
    <div className="p-2 rounded-lg w-2/3">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
        <div className="flex items-center gap-3">
          <span className="text-lg font-medium text-gray-700">
            Chart Library:
          </span>
          <select
            name="chartLibrary"
            title="Select Chart Library"
            value={selectedLibrary}
            onChange={(e) => setSelectedLibrary(e.target.value as ChartLibrary)}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 
                     focus:outline-none focus:border-transparent
                     transition duration-150 ease-in-out shadow-sm"
          >
            <option value={ChartLibrary.ECHARTS}>📈 ECharts</option>
            <option value={ChartLibrary.RECHARTS}>📊 Recharts</option>
            <option value={ChartLibrary.VEGA_LITE}>📋 Vega-Lite</option>
            <option value={ChartLibrary.PLOTLY}>📉 Plotly</option>
          </select>
        </div>
      </div>

      <div className="transition-all duration-300">
        {selectedLibrary === ChartLibrary.RECHARTS && (
          <div className="space-y-5">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <span>📊</span> Recharts - Position Analysis
              </h3>
              <Recharts gene={gene} />
            </div>
          </div>
        )}

        {selectedLibrary === ChartLibrary.ECHARTS && (
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
              <span>📈</span> ECharts Visualization
            </h3>
            <Echarts gene={gene} />
          </div>
        )}

        {selectedLibrary === ChartLibrary.VEGA_LITE && (
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
              <span>📋</span> Vega-Lite Specification
            </h3>
            <Vega gene={gene} />
          </div>
        )}

        {selectedLibrary === ChartLibrary.PLOTLY && (
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
              <span>📉</span> Plotly Visualization
            </h3>
            <Plotly gene={gene} />
          </div>
        )}
      </div>
    </div>
  );
};
export default Charts;
