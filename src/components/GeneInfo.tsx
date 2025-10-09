import React from "react";
import type { CSVRow } from "../hooks/useFetch";
import GeneData from "./GeneData";

const GeneInfo = ({ gene }: { gene: CSVRow | null }) => {
  const [showDetails, setShowDetails] = React.useState(false);
  const handleDetailsClick = () => {
    setShowDetails(!showDetails);
  };
  console.log("gene: ", gene);
  return (
    <div className="w-1/3 p-4">
      <div className="flex flex-col ">
        <div className="flex flex-col gap-3">
          <span className="text-lg font-medium text-gray-700">
            Gene Information:
          </span>
          {showDetails ? (
            <GeneData geneId={gene!["Gene symbol"] as string} />
          ) : (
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
          )}
        </div>
        <button
          onClick={handleDetailsClick}
          className="mt-4 py-2 px-4 bg-red-500 text-black rounded shadow border border-blue-400"
        >
          View {showDetails ? "Less" : "More"} Details
        </button>
      </div>
    </div>
  );
};

export default GeneInfo;
