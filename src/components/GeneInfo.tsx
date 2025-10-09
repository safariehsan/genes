import React from "react";
import type { CSVRow } from "../hooks/useFetch";

const GeneInfo = ({ gene }: { gene: CSVRow | null }) => {
  return (
    <div className="w-1/3 p-4">
      <div className="flex flex-col ">
        <div className="flex flex-col gap-3">
          <span className="text-lg font-medium text-gray-700">
            Gene Information:
          </span>
          <ul className="rounded-md shadow-md border border-gray-100 mt-4 bg-white">
            {Object.entries(gene as CSVRow).map(([key, value], index) => (
              <li
                key={index}
                className={`${index % 2 === 0 ? "bg-gray-100" : ""} p-3`}
              >
                <strong>{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GeneInfo;
