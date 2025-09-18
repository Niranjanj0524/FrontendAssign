import React, { useState } from "react";
import { Loader2, ChevronUp, ChevronDown } from "lucide-react";

export default function DataTable({
  data = [],
  columns = [],
  loading = false,
  selectable = false,
  onRowSelect,
}) {
  const [sortConfig, setSortConfig] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const handleSort = (col) => {
    if (!col.sortable) return;
    let direction = "asc";
    if (sortConfig?.key === col.dataIndex && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key: col.dataIndex, direction });
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];
      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const toggleRow = (row) => {
    let updated;
    if (selectedRows.includes(row)) {
      updated = selectedRows.filter((r) => r !== row);
    } else {
      updated = [...selectedRows, row];
    }
    setSelectedRows(updated);
    onRowSelect?.(updated);
  };

  const toggleSelectAll = () => {
    if (selectedRows.length === data.length) {
      setSelectedRows([]);
      onRowSelect?.([]);
    } else {
      setSelectedRows(data);
      onRowSelect?.(data);
    }
  };

  return (
    <div className="overflow-x-auto w-full">
      <table className="min-w-full border border-gray-200 dark:border-gray-700 text-sm text-left">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            {selectable && (
              <th className="p-2 w-10 text-center">
                <input
                  type="checkbox"
                  checked={selectedRows.length === data.length && data.length > 0}
                  onChange={toggleSelectAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className="p-2 font-medium text-gray-700 dark:text-gray-200 cursor-pointer"
                onClick={() => handleSort(col)}
              >
                <div className="flex items-center gap-1">
                  {col.title}
                  {col.sortable &&
                    sortConfig?.key === col.dataIndex &&
                    (sortConfig.direction === "asc" ? (
                      <ChevronUp size={14} />
                    ) : (
                      <ChevronDown size={14} />
                    ))}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="p-4 text-center text-gray-500 dark:text-gray-400"
              >
                <Loader2 className="animate-spin inline-block mr-2" />
                Loading...
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="p-4 text-center text-gray-500 dark:text-gray-400"
              >
                No data available
              </td>
            </tr>
          ) : (
            sortedData.map((row, idx) => (
              <tr
                key={idx}
                className={`border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition ${
                  selectable && selectedRows.includes(row)
                    ? "bg-blue-100 dark:bg-blue-900"
                    : ""
                }`}
              >
                {selectable && (
                  <td className="p-2 text-center">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      onChange={() => toggleRow(row)}
                      className="cursor-pointer"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="p-2 text-gray-700 dark:text-gray-300"
                  >
                    {row[col.dataIndex]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
