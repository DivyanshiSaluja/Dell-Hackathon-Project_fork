import React, { useState, useMemo } from 'react';
import Papa from 'papaparse';
import { Download, ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight } from 'lucide-react';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  downloadable?: boolean;
  csvFilename?: string;
  searchPlaceholder?: string;
  searchKey?: keyof T | ((row: T) => string);
  renderExpandedRow?: (row: T) => React.ReactNode;
  expandableKey?: keyof T | ((row: T) => boolean); // criteria to allow expand
  roleColor?: 'violet' | 'emerald' | 'amber';
}

export function DataTable<T extends Record<string, any>>({
  columns,
  rows,
  downloadable = false,
  csvFilename = 'data-export',
  searchPlaceholder = 'Search records...',
  searchKey,
  renderExpandedRow,
  expandableKey,
  roleColor = 'violet'
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const pageSize = 10;

  // Role accents
  const colors = {
    violet: {
      text: 'text-violet-600 dark:text-violet-400',
      border: 'focus:border-violet-500 focus:ring-violet-500',
      btn: 'bg-violet-600 hover:bg-violet-700 text-white focus:ring-violet-500',
      btnGhost: 'text-violet-600 hover:bg-violet-50 border-violet-200 dark:text-violet-400 dark:hover:bg-violet-950/20 dark:border-violet-900',
      activePage: 'bg-violet-50 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400'
    },
    emerald: {
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'focus:border-emerald-500 focus:ring-emerald-500',
      btn: 'bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500',
      btnGhost: 'text-emerald-600 hover:bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:hover:bg-emerald-950/20 dark:border-emerald-900',
      activePage: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400'
    },
    amber: {
      text: 'text-amber-600 dark:text-amber-400',
      border: 'focus:border-amber-500 focus:ring-amber-500',
      btn: 'bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-500',
      btnGhost: 'text-amber-600 hover:bg-amber-50 border-amber-200 dark:text-amber-400 dark:hover:bg-amber-950/20 dark:border-amber-900',
      activePage: 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400'
    }
  };

  const activeStyles = colors[roleColor];

  // Global Search Filter
  const filteredRows = useMemo(() => {
    if (!searchQuery) return rows;
    
    return rows.filter(row => {
      if (searchKey) {
        const val = typeof searchKey === 'function' ? searchKey(row) : row[searchKey];
        return String(val || '').toLowerCase().includes(searchQuery.toLowerCase());
      }
      // default: search all text values
      return Object.values(row).some(val => 
        String(val || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [rows, searchQuery, searchKey]);

  // Sort
  const sortedRows = useMemo(() => {
    if (!sortColumn) return filteredRows;

    return [...filteredRows].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];

      if (aVal === bVal) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      const comparison = String(aVal).localeCompare(String(bVal), undefined, { numeric: true, sensitivity: 'base' });
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredRows, sortColumn, sortDirection]);

  // Paginated rows
  const paginatedRows = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    return sortedRows.slice(startIdx, startIdx + pageSize);
  }, [sortedRows, currentPage]);

  const totalPages = Math.ceil(sortedRows.length / pageSize);

  const handleSort = (key: string) => {
    if (sortColumn === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        setSortColumn(null); // reset
      }
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const handleExport = () => {
    // Generate clean object list without complex nested fields
    const exportData = sortedRows.map(row => {
      const cleanObj: Record<string, any> = {};
      columns.forEach(col => {
        // extract values or labels
        const val = row[col.key];
        if (typeof val === 'object' && val !== null) {
          cleanObj[col.label] = JSON.stringify(val);
        } else {
          cleanObj[col.label] = val;
        }
      });
      return cleanObj;
    });

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${csvFilename}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const toggleRow = (id: string) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const canExpand = (row: T) => {
    if (!renderExpandedRow) return false;
    if (!expandableKey) return true;
    return typeof expandableKey === 'function' ? expandableKey(row) : !!row[expandableKey];
  };

  return (
    <div className="space-y-4">
      {/* Table Action Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            className={`
              w-full pl-9 pr-4 py-2 border border-neutral-200 rounded-xl bg-white text-sm outline-none transition-all
              dark:bg-neutral-800 dark:border-neutral-700 dark:text-white
              ${activeStyles.border}
            `}
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {downloadable && (
          <button
            onClick={handleExport}
            className={`
              inline-flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-semibold transition-all
              ${activeStyles.btnGhost}
            `}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        )}
      </div>

      {/* Main Table Grid Container */}
      <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-850 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
              {renderExpandedRow && <th className="w-10 px-4 py-3"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`
                    px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider
                    ${col.sortable ? 'cursor-pointer select-none hover:text-neutral-800 dark:hover:text-white' : ''}
                  `}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && sortColumn === col.key && (
                      sortDirection === 'asc' ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {paginatedRows.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length + (renderExpandedRow ? 1 : 0)} 
                  className="px-6 py-12 text-center text-sm text-neutral-400 dark:text-neutral-500"
                >
                  No records match your query.
                </td>
              </tr>
            ) : (
              paginatedRows.map((row, rIdx) => {
                const rowId = row.id || `row-${rIdx}`;
                const isExpanded = !!expandedRows[rowId];
                const rowCanExpand = canExpand(row);

                return (
                  <React.Fragment key={rowId}>
                    <tr 
                      className={`
                        transition-colors hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40
                        ${isExpanded ? 'bg-neutral-50/40 dark:bg-neutral-800/20' : ''}
                        ${rowCanExpand ? 'cursor-pointer' : ''}
                      `}
                      onClick={() => rowCanExpand && toggleRow(rowId)}
                    >
                      {renderExpandedRow && (
                        <td className="pl-4 py-4 text-center">
                          {rowCanExpand && (
                            <button className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          )}
                        </td>
                      )}
                      
                      {columns.map((col) => (
                        <td key={col.key} className="px-6 py-4 text-sm text-neutral-700 dark:text-neutral-300">
                          {col.render ? col.render(row) : row[col.key]}
                        </td>
                      ))}
                    </tr>
                    
                    {isExpanded && rowCanExpand && renderExpandedRow && (
                      <tr className="bg-neutral-50/20 dark:bg-neutral-800/10">
                        <td colSpan={columns.length + 1} className="px-8 py-4 border-t border-neutral-100 dark:border-neutral-800/50">
                          {renderExpandedRow(row)}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <span className="text-xs text-neutral-400 dark:text-neutral-500">
            Showing Page {currentPage} of {totalPages} ({filteredRows.length} total records)
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`
                p-1.5 border rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed
                ${activeStyles.btnGhost}
              `}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, i) => {
              const p = i + 1;
              const isActive = currentPage === p;
              return (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`
                    w-8 h-8 rounded-lg text-xs font-semibold border transition-all
                    ${isActive 
                      ? `${activeStyles.activePage} border-current ${activeStyles.text}` 
                      : 'border-neutral-200 dark:border-neutral-850 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }
                  `}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`
                p-1.5 border rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed
                ${activeStyles.btnGhost}
              `}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
