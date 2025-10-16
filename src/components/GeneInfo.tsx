import { useState } from "react";
import GeneData from "./GeneData";
import type { CSVGeneInfo } from "../interfaces";

const GeneInfo = ({ gene }: { gene: CSVGeneInfo }) => {
  const [showDetails, setShowDetails] = useState(false);
  const handleDetailsClick = () => {
    setShowDetails(!showDetails);
  };
  return (
    <div className="w-1/3 p-4">
      <div className="flex flex-col">
        <div className="flex flex-col gap-3">
          <span className="text-lg font-medium text-gray-700">
            Gene Information:
          </span>
          {showDetails ? (
            <GeneData geneId={gene!["Ensembl"] as string} />
          ) : (
            <div className="bg-white mt-4 p-5 rounded-lg shadow-sm border border-gray-200">
              <ul className="">
                {Object.entries(gene as CSVGeneInfo).map(
                  ([key, value], index) => (
                    <li
                      key={index}
                      className={`${index % 2 === 0 ? "bg-gray-100" : ""} p-3`}
                    >
                      <strong>{key}:</strong> {value}
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>
        <button
          onClick={handleDetailsClick}
          className="mt-4 py-2 rounded-md font-semibold shadow-sm cursor-pointer hover:bg-blue-300 transition duration-500 bg-blue-200"
        >
          View {showDetails ? "Less" : "More"} Details
        </button>
      </div>
    </div>
  );
};

export default GeneInfo;
