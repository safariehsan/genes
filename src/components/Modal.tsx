import type { CSVRow } from "../hooks/useFetch";
import Chart from "./Charts";
import GeneInfo from "./GeneInfo";

const Modal = ({
  data,
  show,
  setShow,
}: {
  data: CSVRow | null;
  show: boolean;
  setShow: (show: boolean) => void;
}) => {
  return (
    <div
      id="static-modal"
      data-modal-backdrop="static"
      tabIndex={-1}
      className={` ${
        show ? "" : "hidden"
      } overflow-y-auto backdrop-blur-xs overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}
    >
      <div className="relative p-4 w-full max-w-6xl max-h-full inline-block">
        <div className="relative bg-white rounded-lg shadow-md dark:bg-gray-700 border border-gray-200">
          <div className="flex items-center justify-between p-4 border-b border-b-blue-200 rounded-t bg-blue-100 border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              {data?.Biotype || "Gene Details"}
            </h3>
            <button
              onClick={() => setShow(false)}
              type="button"
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-red-600 cursor-pointer rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
              data-modal-hide="default-modal"
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>
          <div className="p-4 md:p-5 space-y-4">
            <div className="w-full flex flex-row text-left text-gray-900 bg-white rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white">
              <GeneInfo gene={data} />
              <Chart gene={data} />
            </div>
          </div>
          <div className="flex items-center justify-end p-2 border-t border-gray-100 bg-gray-200 rounded-b dark:border-gray-600">
            <button
              onClick={() => setShow(false)}
              data-modal-hide="static-modal"
              type="button"
              className="py-2 px-4 rounded-md text-white shadow-sm cursor-pointer hover:bg-red-400 transition duration-500 bg-red-600"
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
