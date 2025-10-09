import React from "react";
import type { CSVRow } from "../hooks/useFetch";
// import Chart from "./Chart";
// import Vega from "./Vega";
import Recharts from "./Recharts";

const Modal = ({
  data,
  show,
  setShow,
}: {
  data: CSVRow | null;
  show: boolean;
  setShow: (show: boolean) => void;
}) => {
  console.log("gene:", data);
  return (
    <div
      id="static-modal"
      data-modal-backdrop="static"
      tabIndex={-1}
      aria-hidden="true"
      className={` ${
        show ? "" : "hidden"
      } overflow-y-auto backdrop-blur-xs overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}
    >
      <div className="relative p-4 w-full max-w-6xl max-h-full inline-block">
        <div className="relative bg-gray-100 rounded-lg shadow-md dark:bg-gray-700 border border-gray-200">
          <div className="flex items-center justify-between p-4 border-b border-b-blue-200 rounded-t bg-blue-100 border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              {data?.Biotype || "Gene Details"}
            </h3>
          </div>
          <div className="p-4 md:p-5 space-y-4">
            <div className="w-full flex flex-row p-4 text-left text-gray-900 bg-white border border-gray-200 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <ul className="border-r-indigo-300 border-r pr-4 w-1/2">
                {Object.entries(data as CSVRow).map(([key, value], index) => (
                  <li key={index} className="mb-3">
                    <strong>{key}:</strong> {value}
                  </li>
                ))}
              </ul>
              <div className="w-full pl-4">
                {/* <Chart gene={data} /> */}
                {/* <Vega gene={data} /> */}
                <Recharts gene={data} />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end p-2 border-t border-gray-100 bg-gray-200 rounded-b dark:border-gray-600">
            <button
              onClick={() => setShow(false)}
              data-modal-hide="static-modal"
              type="button"
              className="py-1 px-4 ms-3 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
