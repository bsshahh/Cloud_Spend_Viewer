import React, { useMemo } from "react";

const Summary = ({ summary, records, data = [] }) => {
  // Calculate dynamic cost distribution from data
  const costDistribution = useMemo(() => {
    const distribution = {
      AWS: 0,
      GCP: 0,
      Other: 0,
      total: 0
    };

    // Calculate total cost per provider
    data.forEach(item => {
      const cost = parseFloat(item.cost_usd) || 0;
      const provider = item.cloud_provider?.toUpperCase();
      
      if (provider === 'AWS') {
        distribution.AWS += cost;
      } else if (provider === 'GCP') {
        distribution.GCP += cost;
      } else {
        distribution.Other += cost;
      }
      
      distribution.total += cost;
    });

    // Calculate percentages
    const awsPercent = distribution.total > 0 ? (distribution.AWS / distribution.total * 100).toFixed(1) : 0;
    const gcpPercent = distribution.total > 0 ? (distribution.GCP / distribution.total * 100).toFixed(1) : 0;
    const otherPercent = distribution.total > 0 ? (distribution.Other / distribution.total * 100).toFixed(1) : 0;

    return {
      AWS: awsPercent,
      GCP: gcpPercent,
      Other: otherPercent,
      totals: {
        AWS: distribution.AWS,
        GCP: distribution.GCP,
        Other: distribution.Other
      }
    };
  }, [data]);

  // Calculate unique services count
  const uniqueServicesCount = useMemo(() => {
    const services = new Set(data.map(item => item.service).filter(Boolean));
    return services.size;
  }, [data]);

  // Calculate provider breakdown for progress bar
  const getProgressBarSegments = () => {
    if (!data.length) return [];

    const awsPercent = parseFloat(costDistribution.AWS) || 0;
    const gcpPercent = parseFloat(costDistribution.GCP) || 0;
    const otherPercent = parseFloat(costDistribution.Other) || 0;

    return [
      { provider: 'AWS', percentage: awsPercent, color: 'from-orange-500 to-orange-600' },
      { provider: 'GCP', percentage: gcpPercent, color: 'from-blue-500 to-green-500' },
      { provider: 'Other', percentage: otherPercent, color: 'from-gray-500 to-gray-600' }
    ].filter(segment => segment.percentage > 0);
  };

  const progressSegments = getProgressBarSegments();

  return (
    <div className="p-8 border-b border-gray-200">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        
        <div className="text-center lg:text-left">
          <p className="text-sm font-medium text-gray-500 mb-2">TOTAL CLOUD SPEND</p>
          <div className="flex items-baseline gap-3">
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ${summary.total_spend?.toLocaleString(undefined, { 
                minimumFractionDigits: 2, 
                maximumFractionDigits: 2 
              }) || '0.00'}
            </div>
            <div className="text-lg text-gray-600">USD</div>
          </div>
          <div className="mt-4 flex items-center justify-center lg:justify-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
              <span className="text-sm text-gray-600">Cloud Infrastructure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
              <span className="text-sm text-gray-600">{uniqueServicesCount} Active Services</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <p className="text-xs font-medium text-blue-700 mb-1">RECORDS</p>
            <p className="text-2xl font-bold text-gray-800">{records?.toLocaleString() || '0'}</p>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <p className="text-xs font-medium text-emerald-700 mb-1">SERVICES</p>
            <p className="text-2xl font-bold text-gray-800">{uniqueServicesCount}</p>
          </div>
        </div>
      </div>

      {/* Dynamic Cost Distribution Visual */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-700">Cost Distribution by Provider</h4>
          <span className="text-sm text-gray-500">
            {data.length > 0 ? 'Real-time' : 'No data'}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden flex">
          {progressSegments.length > 0 ? (
            progressSegments.map((segment, index) => (
              <div
                key={segment.provider}
                className={`h-full bg-gradient-to-r ${segment.color}`}
                style={{ 
                  width: `${segment.percentage}%`,
                  borderRight: index < progressSegments.length - 1 ? '2px solid white' : 'none'
                }}
                title={`${segment.provider}: ${segment.percentage}%`}
              />
            ))
          ) : (
            <div className="h-full w-full bg-gradient-to-r from-gray-300 to-gray-400 rounded-full"></div>
          )}
        </div>
        
        {/* Dynamic Provider Breakdown */}
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          {progressSegments.length > 0 ? (
            progressSegments.map(segment => (
              <div key={segment.provider} className="text-center">
                <div className="font-medium">
                  {segment.provider}: {segment.percentage}%
                </div>
                <div className="text-gray-400">
                  ${segment.provider === 'AWS' ? costDistribution.totals.AWS?.toFixed(2) :
                     segment.provider === 'GCP' ? costDistribution.totals.GCP?.toFixed(2) :
                     costDistribution.totals.Other?.toFixed(2)}
                </div>
              </div>
            ))
          ) : (
            <div className="w-full text-center py-2">
              <span className="text-gray-400 italic">No provider data available</span>
            </div>
          )}
        </div>

        {/* Legend */}
        {progressSegments.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {progressSegments.map(segment => (
              <div key={`legend-${segment.provider}`} className="flex items-center gap-1">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${segment.color}`}></div>
                <span className="text-xs text-gray-600">
                  {segment.provider} ({segment.percentage}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Summary;