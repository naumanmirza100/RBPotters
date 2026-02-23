import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const ComparisonTable = ({ headers, rows, className }) => {
  const [sortConfig, setSortConfig] = useState(null);

  const sortedRows = React.useMemo(() => {
    let sortableRows = [...rows];
    if (sortConfig !== null) {
      sortableRows.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        
        if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }
    return sortableRows;
  }, [rows, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className={cn("article-table-container overflow-x-auto", className)}>
      <table className="article-table min-w-full">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th 
                key={index} 
                className="cursor-pointer hover:bg-[#6D28D9] transition-colors group select-none"
                onClick={() => requestSort(index)}
              >
                <div className="flex items-center gap-2">
                  {header}
                  <ArrowUpDown size={14} className="opacity-50 group-hover:opacity-100" />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="whitespace-normal">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;