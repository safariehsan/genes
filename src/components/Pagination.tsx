const Pagination = ({
  currentPage,
  totalPages,
  handlePageChange,
}: {
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}) => {
  return (
    <div className="m-4 flex items-center justify-center gap-4 bg-white">
      <button
        className={`rounded-md shadow-sm p-2 hover:cursor-pointer hover:bg-blue-200 transition duration-500 bg-blue-100 ${
          currentPage === 1 ? "bg-gray-300 text-gray-500 cursor-text" : ""
        }`}
        disabled={currentPage === 1}
        onClick={() => handlePageChange(1)}
      >
        First
      </button>
      <button
        className={`rounded-md shadow-sm p-2 hover:cursor-pointer hover:bg-blue-200 transition duration-500 bg-blue-100 ${
          currentPage === 1 ? "bg-gray-300 text-gray-500 cursor-text" : ""
        }`}
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Previous
      </button>
      <span className="font-semibold"> Page {currentPage} </span>
      <button
        className={`rounded-md shadow-sm p-2 px-4 hover:cursor-pointer hover:bg-blue-200 transition duration-500 bg-blue-100 ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 cursor-text"
            : ""
        }`}
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </button>
      <button
        className={`rounded-md shadow-sm p-2 px-4 hover:cursor-pointer hover:bg-blue-200 transition duration-500 bg-blue-100 ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 cursor-text"
            : ""
        }`}
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(totalPages)}
      >
        Last
      </button>
    </div>
  );
};

export default Pagination;
