import { useState, useCallback, memo, useMemo } from "react";
import Pagination from "./components/Pagination";
import type { CSVGeneInfo } from "./interfaces";
import { useFetch } from "./hooks/useFetch";
import Loading from "./components/Loading";
import Header from "./components/Header";
import Modal from "./components/Modal";
import Table from "./components/Table";
import "./App.css";

const url = "./genes_human.csv";
const columnsToRemove = 2;
interface CSVDisplayProps {
  url?: string;
}

const App: React.FC<CSVDisplayProps> = () => {
  const [pageSize, setPageSize] = useState(20);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState<CSVGeneInfo | null>(
    null
  );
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
    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
    const filteredData = data.map((row: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return filteredHeaders.reduce((acc: any, header: string) => {
        acc[header] = row[header];
        return acc;
      }, {} as CSVGeneInfo);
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
          data={selectedRowData as CSVGeneInfo}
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
          <i>CSV Data ({totalRows.toLocaleString()} total rows)</i>
          <select
            name="pageSize"
            title="pageSize"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="px-2 ml-4 border border-gray-300 rounded-md bg-gray-100 text-gray-700 
                     transition duration-150 ease-in-out shadow-lg"
          >
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default memo(App);
