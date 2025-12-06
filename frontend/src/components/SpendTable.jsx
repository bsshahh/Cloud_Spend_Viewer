import React, { useState,useEffect } from "react";
import Pagination from "./Pagination";

const SpendTable = ({ data, onRowClick, paginationInfo, 
  onPageChange, 
  onItemsPerPageChange,
  onSortChange  }) => {
  const [sortConfig, setSortConfig] = useState({
    key: paginationInfo.sort||"date",
    direction: paginationInfo.order||"asc",
  });
  
  useEffect(() => {
    setSortConfig({
      key: paginationInfo.sort || "date",
      direction: paginationInfo.order || "desc",
    });
  }, [paginationInfo.sort, paginationInfo.order]);

  const currentData = data;

  const sortedData = React.useMemo(() => {
    let sortableData = [...data];

    sortableData.sort((a, b) => {
      if (sortConfig.key === "cost_usd") {
        return sortConfig.direction === "asc"
          ? Number(a.cost_usd) - Number(b.cost_usd)
          : Number(b.cost_usd) - Number(a.cost_usd);
      }

      if (sortConfig.key === "date") {
        return sortConfig.direction === "asc"
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date);
      }

      return 0;
    });

    return sortableData;
  }, [currentData, sortConfig]);


  const requestSort = (key) => {
    const newDirection = sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc";
    
    // Update local state for UI
    setSortConfig({
      key,
      direction: newDirection,
    });
    
    // Trigger server-side sorting
    if (onSortChange) {
      onSortChange(key, newDirection);
    }
  };

  // Enhanced sort icons with better visibility
  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return (
        <span className="inline-flex flex-col ml-1 opacity-40">
          <span className="text-[10px] leading-3">▲</span>
          <span className="text-[10px] leading-3">▼</span>
        </span>
      );
    }

    return (
      <span className="ml-1">
        {sortConfig.direction === "asc" ? (
          <span className="inline-flex items-center text-blue-600 font-bold">
            <span className="text-sm">↑</span>
            <span className="text-[10px] ml-1">ASC</span>
          </span>
        ) : (
          <span className="inline-flex items-center text-blue-600 font-bold">
            <span className="text-sm">↓</span>
            <span className="text-[10px] ml-1">DESC</span>
          </span>
        )}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getEnvStyle = (env) => {
    switch (env?.toLowerCase()) {
      case "prod":
        return "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-sm";
      case "staging":
        return "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-sm";
      case "dev":
        return "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const getTeamColor = (team) => {
    const colors = {
      Core: "from-purple-500 to-purple-600",
      Web: "from-blue-500 to-blue-600",
      Data: "from-green-500 to-green-600",
    };
    return colors[team] || "from-gray-500 to-gray-600";
  };

  const getCostColor = (amount) => {
    const cost = parseFloat(amount);
    if (cost > 1000)
      return "text-red-600 font-bold bg-red-50 px-2 py-1 rounded-lg";
    if (cost > 500)
      return "text-amber-600 font-semibold bg-amber-50 px-2 py-1 rounded-lg";
    if (cost > 100)
      return "text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-lg";
    return "text-green-600 bg-green-50 px-2 py-1 rounded-lg";
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
            <th
              onClick={() => requestSort("date")}
              className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider cursor-pointer group hover:bg-gray-200 transition-colors"
            >
              <div className="flex items-center">
                <span className="mr-2">📅</span>
                Date
                <SortIcon columnKey="date" />
              </div>
              <div className="text-xs font-normal text-gray-500 mt-1">
                Click to sort
              </div>
            </th>

            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
              <div className="flex items-center">
                <span className="mr-2">☁️</span>
                Provider
              </div>
            </th>

            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
              <div className="flex items-center">
                <span className="mr-2">⚙️</span>
                Service
              </div>
            </th>

            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
              <div className="flex items-center">
                <span className="mr-2">👥</span>
                Team
              </div>
            </th>

            <th className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
              <div className="flex items-center">
                <span className="mr-2">🌿</span>
                Environment
              </div>
            </th>

            <th
              onClick={() => requestSort("cost_usd")}
              className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wider cursor-pointer group hover:bg-gray-200 transition-colors"
            >
              <div className="flex items-center">
                <span className="mr-2">💵</span>
                Cost (USD)
                <SortIcon columnKey="cost_usd" />
              </div>
              <div className="text-xs font-normal text-gray-500 mt-1">
                Click to sort
              </div>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan="6" className="px-8 py-16 text-center">
                <div className="flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl">📭</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">
                    No Data Available
                  </h3>
                  <p className="text-gray-500 max-w-md">
                    No cloud spend records match your current filter criteria.
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Try adjusting your filters
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            sortedData.map((row, i) => (
              <tr
                key={i}
                onClick={() => onRowClick && onRowClick(row)}
                className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100 last:border-b-0 cursor-pointer group"
              >
                <td className="px-6 py-4 relative">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900">
                      {formatDate(row.date)}
                    </span>
                    <span className="text-xs text-gray-500 mt-1">
                      {new Date(row.date).toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </span>
                  </div>
                  <div className="absolute right-2 top-1/y2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-blue-500 text-sm">▶</span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        row.cloud_provider === "AWS"
                          ? "bg-gradient-to-br from-orange-500 to-yellow-500"
                          : row.cloud_provider === "GCP"
                          ? "bg-gradient-to-br from-blue-500 to-green-500"
                          : "bg-gradient-to-br from-gray-500 to-gray-600"
                      }`}
                    >
                      <span className="text-white font-bold text-xs">
                        {row.cloud_provider?.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {row.cloud_provider}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="group relative">
                    <span className="font-medium text-gray-800">
                      {row.service}
                    </span>
                    <div className="absolute left-0 bottom-full mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                      Service: {row.service}
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getTeamColor(
                      row.team
                    )}`}
                  >
                    {row.team}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${getEnvStyle(
                      row.env
                    )}`}
                  >
                    {row.env?.toUpperCase()}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div
                    className={`inline-flex items-center ${getCostColor(
                      row.cost_usd
                    )}`}
                  >
                    <span className="font-mono">
                      {formatCurrency(row.cost_usd)}
                    </span>
                    {parseFloat(row.cost_usd) > 1000 && (
                      <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-800 text-xs font-bold rounded-full">
                        HIGH
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Table Footer with Pagination */}
      {sortedData.length > 0 && (
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-6 border-t border-gray-200">
          <div className="space-y-4">
            {/* Pagination Component */}
            <Pagination
              currentPage={paginationInfo.currentPage}
              totalPages={paginationInfo.totalPages}
              totalRecords={paginationInfo.totalRecords}
              itemsPerPage={paginationInfo.pageSize}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
            
            {/* Sorting info */}
            <div className="flex justify-center">
              <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
               {sortConfig.key ? (
                  <>
                    Sorted by:{" "}
                    <span className="font-bold text-blue-700">
                      {sortConfig.key.replace("_", " ")} (
                      {sortConfig.direction.toUpperCase()})
                    </span>
                  </>
                ) : (
                  "Not sorted"
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpendTable;