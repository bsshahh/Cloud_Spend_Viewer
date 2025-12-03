import React from "react";

const SpendDetails = ({ data, isOpen, onClose }) => {
  if (!isOpen || !data) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getProviderIcon = (provider) => {
    switch (provider?.toLowerCase()) {
      case 'aws': return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg';
      case 'gcp': return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg';
      case 'azure': return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg';
      default: return null;
    }
  };

  const generateDescription = () => {
    const provider = data.cloud_provider || 'Cloud';
    const service = data.service || 'service';
    const team = data.team || 'team';
    const env = data.env || 'environment';
    const cost = formatCurrency(data.cost_usd || 0);
    const date = formatDate(data.date);

    return `This is ${provider} ${service} spend from the ${team} team in ${env} environment. The charge of ${cost} was recorded on ${date}.`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                {getProviderIcon(data.cloud_provider) ? (
                  <img 
                    src={getProviderIcon(data.cloud_provider)} 
                    alt={data.cloud_provider}
                    className="w-10 h-10 bg-white p-1 rounded-lg"
                  />
                ) : (
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-2xl">☁️</span>
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold">Spend Detail</h2>
                  <p className="text-blue-100 text-sm">Complete record information</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 text-2xl"
              >
                ×
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Cost Highlight */}
            <div className="mb-8 text-center">
              <div className="inline-block bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <div className="text-sm text-gray-600 mb-2">TOTAL COST</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {formatCurrency(data.cost_usd)}
                </div>
                <div className="text-sm text-gray-500 mt-2">
                  {formatDate(data.date)}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 bg-gray-50 rounded-xl p-4 border border-gray-200">
              <div className="flex items-start gap-2">
                <span className="text-lg">📝</span>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Description</h4>
                  <p className="text-gray-600">{generateDescription()}</p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-4 border border-blue-100">
                <div className="text-xs text-gray-500 mb-1">CLOUD PROVIDER</div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {data.cloud_provider === 'AWS' ? '☁️' : 
                     data.cloud_provider === 'GCP' ? '☁️' : 
                     data.cloud_provider === 'Azure' ? '☁️' : '☁️'}
                  </span>
                  <div className="font-bold text-gray-800">{data.cloud_provider || 'Not specified'}</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-4 border border-emerald-100">
                <div className="text-xs text-gray-500 mb-1">SERVICE</div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚙️</span>
                  <div className="font-bold text-gray-800">{data.service || 'Not specified'}</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-4 border border-purple-100">
                <div className="text-xs text-gray-500 mb-1">TEAM</div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">👥</span>
                  <div className="font-bold text-gray-800">{data.team || 'Not specified'}</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-amber-50 rounded-xl p-4 border border-amber-100">
                <div className="text-xs text-gray-500 mb-1">ENVIRONMENT</div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🌿</span>
                  <div className="font-bold text-gray-800">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      data.env === 'prod' ? 'bg-red-100 text-red-800' :
                      data.env === 'staging' ? 'bg-yellow-100 text-yellow-800' :
                      data.env === 'dev' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {data.env?.toUpperCase() || 'NOT SPECIFIED'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-3">Additional Information</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Record Date</span>
                  <span className="font-medium">{formatDate(data.date)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Data Type</span>
                  <span className="font-medium">Cloud Spend Record</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Processed
                  </span>
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-start gap-2">
                <span className="text-lg">💡</span>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Cost Insight</h4>
                  <p className="text-gray-600 text-sm">
                    {parseFloat(data.cost_usd) > 1000 
                      ? "This is a high-cost item. Consider reviewing this service for optimization opportunities."
                      : parseFloat(data.cost_usd) > 100
                      ? "This cost is within normal range for this type of service."
                      : "This is a low-cost service item."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 p-4 border-t border-gray-200 rounded-b-2xl">
            <div className="flex justify-between items-center">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Close
              </button>
              <div className="text-xs text-gray-500">
                Record ID: {data.id || 'N/A'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpendDetails;