import type { CSVGeneInfo } from "../interfaces";

const Table = ({
  headers,
  data,
  onRowClick,
}: {
  headers: string[];
  data: CSVGeneInfo[];
  onRowClick: (rowIndex: number) => void;
}) => {
  return (
    <table className="w-full text-xs mb-4 pb-4 text-left rtl:text-right text-gray-500">
      <thead className="text-xs text-gray-700 uppercase bg-blue-300 dark:bg-gray-700 dark:text-gray-400">
        <tr>
          {headers.map((header: string, index: number) => (
            <th scope="col" className="px-6 py-3 text-md font-bold" key={index}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {data.map((row: any, rowIndex: number) => (
          <tr
            onClick={() => onRowClick(rowIndex)}
            key={rowIndex}
            className={`${
              rowIndex % 2 === 0 ? "bg-white" : "bg-blue-50"
            } border-b border-gray-200 hover:bg-gray-200 hover:cursor-pointer duration-500 transition-all`}
          >
            {headers.map((header: string, cellIndex: number) => (
              <td
                key={cellIndex}
                className="px-6 py-4  text-gray-900 whitespace-nowrap dark:text-white"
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
  );
};

export default Table;
