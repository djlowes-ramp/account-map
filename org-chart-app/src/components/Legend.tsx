/**
 * Legend Component
 * 
 * Displays a key explaining the visual elements in the org chart.
 */

const Legend = () => {
  return (
    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 p-4 z-10 max-w-xs">
      <h4 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Legend
      </h4>
      
      {/* Line types */}
      <div className="space-y-2 mb-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Relationships</p>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-gray-600"></div>
          <span className="text-xs text-gray-700">Direct Report</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 border-t-2 border-dashed border-gray-400"></div>
          <span className="text-xs text-gray-700">Matrix / Influence</span>
        </div>
      </div>
      
      {/* Account Roles */}
      <div className="space-y-2 mb-4">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Account Roles</p>
        <div className="flex flex-wrap gap-1">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Sell-to
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Build-with
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            Sell-through
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            Sell-with
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
            Advisory
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
            Executive
          </span>
        </div>
      </div>
      
      {/* Special indicators */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Indicators</p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-300">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            DRI
          </span>
          <span className="text-xs text-gray-700">Directly Responsible Individual</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-semibold">A</div>
          <span className="text-xs text-gray-700">DRI avatar (gold)</span>
        </div>
      </div>
    </div>
  );
};

export default Legend;
