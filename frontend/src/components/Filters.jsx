const Filters = ({ filters, onChange }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Cloud Provider Filter */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Cloud Provider</label>
          <select 
            value={filters.cloud} 
            onChange={e => onChange("cloud", e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="">All Providers</option>
            <option value="AWS">AWS</option>
            <option value="GCP">GCP</option>
          </select>
        </div>

        {/* Team Filter */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Team</label>
          <select 
            value={filters.team} 
            onChange={e => onChange("team", e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="">All Teams</option>
            <option value="Core">Core</option>
            <option value="Web">Web</option>
            <option value="Data">Data</option>
          </select>
        </div>

        {/* Environment Filter */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Environment</label>
          <select 
            value={filters.env} 
            onChange={e => onChange("env", e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="">All Environments</option>
            <option value="prod">Production</option>
            <option value="staging">Staging</option>
            <option value="dev">Development</option>
          </select>
        </div>

        {/* Month Filter */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Month</label>
          <input
            type="month"
            value={filters.month}
            onChange={(e) => onChange("month", e.target.value)}
            className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          />
        </div>
      </div>

      {/* Active Filters */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          {Object.entries(filters).map(([key, value]) => {
            if (!value) return null;
            
            return (
              <span
                key={key}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-1"
              >
                {key}: {value}
                <button
                  onClick={() => onChange(key, "")}
                  className="ml-1 hover:text-blue-600"
                >
                  ×
                </button>
              </span>
            );
          })}
          {Object.values(filters).every(v => !v) && (
            <span className="text-gray-500 text-sm">No filters applied</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filters;