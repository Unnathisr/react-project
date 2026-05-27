import React from 'react';
import { ChevronLeft, ChevronRight, MoreVertical, Eye } from 'lucide-react';
import './Table.css';

interface Column {
  key: string;
  label: string | React.ReactNode;
  render?: (row: any) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  totalEntries: number;
}

const Table: React.FC<TableProps> = ({ columns, data, totalEntries }) => {
  return (
    <div className="table-container">
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="table-pagination">
        <div className="pagination-info">
          Showing 1 to {data.length} of {totalEntries} entries
        </div>
        
        <div className="pagination-controls">
          <button className="page-btn"><ChevronLeft size={16} /></button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">4</button>
          <button className="page-btn">5</button>
          <span className="page-dots">...</span>
          <button className="page-btn">49</button>
          <button className="page-btn"><ChevronRight size={16} /></button>
          
          <select className="per-page-select" defaultValue="10">
            <option value="10">10 / page</option>
            <option value="20">20 / page</option>
            <option value="50">50 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Table;
