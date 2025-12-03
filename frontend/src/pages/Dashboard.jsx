import React, { useEffect, useState } from "react";
import { fetchSpendData } from "../api/baseApi";
import SpendTable from "../components/SpendTable";
import Summary from "../components/Summary";
import Filters from "../components/Filters";
import SpendChart from "../components/SpendChart";
import SpendDetails from "../components/SpendDetails";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState(0);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chartDimension, setChartDimension] = useState("month");

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
    totalRecords: 0,
    sort: null,
    order: "desc",
  });

  const [filters, setFilters] = useState({
    cloud: "",
    month: "",
    team: "",
    env: "",
  });

  const updateFilter = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const fetchData = () => {
    setLoading(true);
    fetchSpendData(
      filters,
      pagination.currentPage,
      pagination.pageSize,
      pagination.sort,
      pagination.order
    )
      .then((res) => {
        setSummary(res.summary);
        setData(res.data); // This is paginated data
        setRecords(res.records || res.pagination?.totalRecords);

        // Update pagination info from backend
        if (res.pagination) {
          setPagination((prev) => ({
            ...prev,
            totalPages: res.pagination.totalPages,
            totalRecords: res.pagination.totalRecords,
            pageSize: res.pagination.pageSize,
          }));
        }

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [
    filters,
    pagination.currentPage,
    pagination.pageSize,
    pagination.sort,
    pagination.order,
  ]);

  // Add pagination handlers
  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const handleItemsPerPageChange = (itemsPerPage) => {
    setPagination((prev) => ({
      ...prev,
      pageSize: itemsPerPage,
      currentPage: 1, // Reset to first page
    }));
  };

  // Add sorting handler
  const handleSortChange = (sortKey, sortOrder) => {
    setPagination((prev) => ({
      ...prev,
      sort: sortKey,
      order: sortOrder,
      currentPage: 1, // Reset to first page when sorting
    }));
  };

  const handleRowClick = (rowData) => {
    setSelectedRow(rowData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRow(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-8">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 text-center md:text-left">
          <div className="inline-flex items-center gap-3 mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full">
            <span className="text-2xl">☁️</span>
            <h1 className="text-2xl font-bold tracking-tight">
              CloudSpend Viewer
            </h1>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
            Cloud Cost Dashboard
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl">
            Track, analyze and optimize your cloud infrastructure spending
            across multiple providers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-6 shadow-lg border border-blue-100 transform transition-transform hover:scale-[1.02]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl text-white">💰</span>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Total Records
                </p>
                <p className="text-2xl font-bold text-gray-800">
                  {records?.toLocaleString() || "0"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-6 shadow-lg border border-emerald-100 transform transition-transform hover:scale-[1.02]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl text-white">📊</span>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Data Points</p>
                <p className="text-2xl font-bold text-gray-800">
                  {data.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-6 shadow-lg border border-purple-100 transform transition-transform hover:scale-[1.02]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl text-white">⚡</span>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Real-time</p>
                <p className="text-2xl font-bold text-gray-800">Live</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="mb-8">
          <SpendChart data={data} dimension={chartDimension} />
        </div>

        {/* Filters Section */}
        <div className="mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white">🔍</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Filter & Explore
              </h3>
            </div>
            <Filters filters={filters} onChange={updateFilter} />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
          {loading ? (
            <div className="p-16 flex flex-col items-center justify-center">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-blue-200 rounded-full"></div>
                <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
              </div>
              <p className="mt-6 text-lg font-medium text-gray-700">
                Loading cloud spend data...
              </p>
              <p className="text-gray-500 mt-2">
                Fetching the latest information
              </p>
            </div>
          ) : (
            <>
              <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                      Cloud Spend Analytics
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Click on any row to view detailed information
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-full border border-blue-100">
                    <span className="text-sm text-gray-600">
                      <span className="text-blue-600 font-medium">
                        📱 Interactive:
                      </span>{" "}
                      Click rows for details
                    </span>
                  </div>
                </div>
              </div>
              <Summary summary={summary} records={records} data={data} />
              <SpendTable
                data={data}
                onRowClick={handleRowClick}
                paginationInfo={pagination}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
                onSortChange={handleSortChange}
              />{" "}
            </>
          )}
        </div>

        {/* Detail Modal */}
        {selectedRow && (
          <SpendDetails
            data={selectedRow}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            <span>💡</span>
            <span className="font-medium">Features:</span>
            <span className="text-gray-500">Chart | Details | Filters</span>
          </div>
          <p className="text-gray-400 text-xs mt-3">
            CloudSpend Viewer • v2.0 • Enhanced Analytics Dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
