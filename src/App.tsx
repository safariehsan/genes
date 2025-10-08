import { useState, useCallback, memo, useMemo } from "react";
import { useFetch, type CSVRow } from "./hooks/useFetch";
import Header from "./Header";
import Modal from "./Modal";
import "./App.css";

const url = "./genes_human.csv";
const columnsToRemove = 2;
interface CSVDisplayProps {
  url?: string;
}

const App: React.FC<CSVDisplayProps> = () => {
  const [pageSize] = useState(20);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState<CSVRow | null>(null);
  const {
    data,
    headers,
    loading,
    error,
    totalRows,
    loadPage,
    currentPage,
    totalPages,
  } = useFetch(url, pageSize);

  const handlePageChange = useCallback(
    async (newPage: number) => {
      await loadPage(newPage, pageSize);
    },
    [loadPage, pageSize]
  );

  const { filteredHeaders, filteredData } = useMemo(() => {
    if (headers.length <= columnsToRemove) {
      return { filteredHeaders: [], filteredData: [] };
    }

    const filteredHeaders = headers.slice(0, headers.length - columnsToRemove);

    // More efficient: create the filtered data in one pass
    const filteredData = data.map((row) => {
      return filteredHeaders.reduce((acc, header) => {
        acc[header] = row[header];
        return acc;
      }, {} as CSVRow);
    });

    return { filteredHeaders, filteredData };
  }, [data, headers]);

  if (loading && data.length === 0) {
    return (
      <div role="status">
        <svg
          aria-hidden="true"
          className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  if (error) return <div>Error: {error}</div>;

  // Error State
  if (error) {
    return (
      <div className="bg-red-600 p-4 rounded-md text-white">
        <h3>Error Loading Data</h3>
        <p>{error}</p>
        <p>Make sure the file exists at: {url}</p>
      </div>
    );
  }

  // Empty State
  if (data.length === 0) {
    return (
      <div className="bg-yellow-100 p-4 rounded-md text-yellow-800">
        No data found in the CSV file
      </div>
    );
  }

  const handleRowClick = (rowIndex: number) => {
    setSelectedRowData(data[rowIndex]);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white">
      <Header />
      {isModalOpen && (
        <Modal
          data={selectedRowData}
          show={isModalOpen}
          setShow={setIsModalOpen}
        />
      )}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="relative overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full text-xs text-left rtl:text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-blue-300 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                {filteredHeaders.map((header: string, index: number) => (
                  <th scope="col" className="px-6 py-3" key={index}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, rowIndex: number) => (
                <tr
                  onClick={() => handleRowClick(rowIndex)}
                  key={rowIndex}
                  className="bg-white border-b border-gray-200 hover:bg-gray-100 hover:cursor-pointer duration-500 transition-all"
                >
                  {filteredHeaders.map((header: string, cellIndex: number) => (
                    <td
                      key={cellIndex}
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {row[header] !== null && row[header] !== undefined
                        ? String(row[header])
                        : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <br />
          <i>CSV Data ({totalRows.toLocaleString()} total rows)</i>
          <div className="m-4 flex items-center justify-center gap-4 bg-white">
            <button
              className={`${
                currentPage === 1 ? "bg-gray-500 text-gray-300 cursor-text" : ""
              }`}
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>
            <span> Page {currentPage} </span>
            <button
              className={`${
                currentPage === totalPages ? "bg-gray-500 text-gray-300" : ""
              }`}
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(App);
