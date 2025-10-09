import { useState, useCallback, memo, useMemo } from "react";
import { useFetch, type CSVRow } from "./hooks/useFetch";
import Header from "./components/Header";
import Modal from "./components/Modal";
import "./App.css";
import Table from "./components/Table";
import Loading from "./components/Loading";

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
    return <Loading />;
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
          <Table
            headers={filteredHeaders}
            data={filteredData}
            onRowClick={handleRowClick}
          />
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
