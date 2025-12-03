import React, { useMemo } from "react";

const SpendChart = ({ data }) => {
  // Process data for monthly chart
  const monthlyData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const monthGroups = {};

    // Group data by month
    data.forEach(item => {
      const date = new Date(item.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      
      if (!monthGroups[monthKey]) {
        monthGroups[monthKey] = {
          label: monthLabel,
          total: 0,
          count: 0,
          date: date
        };
      }

      monthGroups[monthKey].total += parseFloat(item.cost_usd) || 0;
      monthGroups[monthKey].count += 1;
    });
    
    const result = Object.values(monthGroups);
    result.sort((a, b) => a.date - b.date);

    return result;
  }, [data]);

  // Calculate stats
  const stats = useMemo(() => {
    if (monthlyData.length === 0) {
      return { total: 0, average: 0, highest: 0, lowest: 0, highestIndex: -1, lowestIndex: -1 };
    }

    const totals = monthlyData.map(item => item.total);
    const total = totals.reduce((sum, val) => sum + val, 0);
    const average = total / monthlyData.length;
    const highest = Math.max(...totals);
    const lowest = Math.min(...totals);
    
    // Find the indices of highest and lowest months
    const highestIndex = totals.indexOf(highest);
    const lowestIndex = totals.indexOf(lowest);

    return {
      total: parseFloat(total.toFixed(2)),
      average: parseFloat(average.toFixed(2)),
      highest: parseFloat(highest.toFixed(2)),
      lowest: parseFloat(lowest.toFixed(2)),
      highestIndex,
      lowestIndex
    };
  }, [monthlyData]);

  if (monthlyData.length === 0) {
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-lg">📊</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-800">Monthly Spend Trend</h3>
            <p className="text-sm text-gray-600">No data available for chart</p>
          </div>
        </div>
      </div>
    );
  }

  const maxBarValue = Math.max(...monthlyData.map(item => item.total));

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-200">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-lg">📈</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-xl">Monthly Spend Trend</h3>
            <p className="text-sm text-gray-600">
              {monthlyData.length} months • ${stats.total.toLocaleString()} total
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full">
          <span className="text-sm text-blue-700 font-medium">📅 Monthly View</span>
        </div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="mb-8">
        {/* Bars Container */}
        <div className="relative bg-gradient-to-b from-gray-50 to-white rounded-xl p-6 border border-gray-200">
          {/* Bars with proper spacing */}
          <div className="flex items-end justify-between h-64 gap-3">
            {monthlyData.map((month, index) => {
              const percentage = maxBarValue > 0 ? (month.total / maxBarValue * 100) : 0;
              const barHeight = `${Math.max(percentage, 10)}%`;
              const isCurrentMonth = index === monthlyData.length - 1;
              const isPeak = index === stats.highestIndex;
              const isLow = index === stats.lowestIndex;
              
              return (
                <div 
                  key={index} 
                  className="flex-1 flex flex-col items-center h-full min-w-[90px] relative"
                >
                  {/* Peak/Low indicator - Above the value */}
                  {(isPeak || isLow) && (
                    <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs px-3 py-1.5 rounded-full whitespace-nowrap z-10 font-medium shadow-sm ${
                      isPeak 
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' 
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}>
                      {isPeak ? '⚡ PEAK' : '📉 LOW'}
                    </div>
                  )}
                  
                  {/* Value Display - Always visible with proper spacing */}
                  <div className="mb-4 text-center">
                    <div className="text-base font-bold text-gray-800 bg-white px-3 py-2 rounded-lg shadow border border-gray-200 whitespace-nowrap">
                      ${month.total.toFixed(1)}
                    </div>
                  </div>
                  
                  {/* Bar Container */}
                  <div className="flex-1 w-full flex flex-col justify-end">
                    {/* Bar */}
                    <div 
                      className={`w-4/5 mx-auto rounded-t-xl transition-all duration-300 hover:opacity-90 ${
                        isCurrentMonth 
                          ? 'bg-gradient-to-t from-blue-600 to-blue-500 shadow-lg' 
                          : 'bg-gradient-to-t from-blue-500 to-blue-400 shadow-md'
                      } ${isPeak ? 'ring-2 ring-yellow-400' : isLow ? 'ring-2 ring-emerald-300' : ''}`}
                      style={{ height: barHeight }}
                    >
                      {/* Inner shine effect */}
                      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent rounded-t-xl"></div>
                      
                      {/* Percentage inside bar for tall bars */}
                      {percentage > 30 && (
                        <div className="absolute bottom-2 left-0 right-0 text-center">
                          <span className="text-xs font-bold text-white drop-shadow">
                            {percentage.toFixed(0)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Month label with record count */}
                  <div className="mt-6 text-center w-full">
                    <div className="text-sm font-semibold text-gray-800">
                      {month.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {month.count} {month.count === 1 ? 'record' : 'records'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend - Fixed spacing */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-400 rounded shadow-sm"></div>
                <span className="text-sm text-gray-700">Regular months</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded shadow-sm"></div>
                <span className="text-sm text-gray-700">Current month</span>
              </div>
            </div>
            <div className="text-sm text-gray-700 font-medium">
              Total: <span className="text-gray-900">${stats.total.toLocaleString(undefined, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1
              })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Summary - Fixed grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
          <div className="text-xs text-blue-700 font-medium mb-2 uppercase tracking-wider">TOTAL SPEND</div>
          <div className="text-2xl font-bold text-gray-800">${stats.total.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">Across all months</div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5 border border-emerald-200">
          <div className="text-xs text-emerald-700 font-medium mb-2 uppercase tracking-wider">MONTHLY AVG</div>
          <div className="text-2xl font-bold text-gray-800">${stats.average.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">Average per month</div>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-5 border border-yellow-200">
          <div className="text-xs text-yellow-700 font-medium mb-2 uppercase tracking-wider">HIGHEST MONTH</div>
          <div className="text-2xl font-bold text-gray-800">${stats.highest.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">
            {monthlyData[stats.highestIndex]?.label || 'N/A'}
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5 border border-emerald-200">
          <div className="text-xs text-emerald-700 font-medium mb-2 uppercase tracking-wider">LOWEST MONTH</div>
          <div className="text-2xl font-bold text-gray-800">${stats.lowest.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">
            {monthlyData[stats.lowestIndex]?.label || 'N/A'}
          </div>
        </div>
      </div>

      {/* Peak/Low Color Legend */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded-full ring-2 ring-yellow-200"></div>
            <span className="text-sm text-gray-700">Peak (Highest spend)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-400 rounded-full ring-2 ring-emerald-200"></div>
            <span className="text-sm text-gray-700">Low (Lowest spend)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpendChart;