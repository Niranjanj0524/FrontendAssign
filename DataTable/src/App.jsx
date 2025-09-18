import React, { useState } from "react";
import DataTable from "./DataTable";

export default function App() {
  const [selected, setSelected] = useState([]);

  const columns = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
    { key: "city", title: "City", dataIndex: "city", sortable: true },
  ];

  const data = [
    { name: "Alice", age: 24, city: "New York" },
    { name: "Bob", age: 30, city: "London" },
    { name: "Charlie", age: 28, city: "Paris" },
    { name: "Diana", age: 22, city: "Tokyo" },
  ];

  return (
    <div className="p-6 space-y-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      <h1 className="text-xl font-bold text-gray-800 dark:text-gray-200">
        DataTable Example
      </h1>

      <DataTable
        data={data}
        columns={columns}
        loading={false}
        selectable
        onRowSelect={(rows) => setSelected(rows)}
      />

      <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-md">
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Selected Rows:
        </h2>
        <pre className="text-xs text-gray-600 dark:text-gray-400">
          {JSON.stringify(selected, null, 2)}
        </pre>
      </div>
    </div>
  );
}
