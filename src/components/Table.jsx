export default function Table({ columns, data, rowKey }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-50 dark:bg-slate-700/50 text-gray-600 dark:text-gray-300 text-xs uppercase font-semibold">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 md:px-6 py-3 md:py-4">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-slate-700 text-sm">
          {data.map((row) => (
            <tr
              key={row[rowKey]}
              className="hover:bg-blue-50/50 dark:hover:bg-slate-700/30 transition-colors"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 md:px-6 py-3 md:py-4">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


