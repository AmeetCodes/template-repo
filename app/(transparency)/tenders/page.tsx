import Link from 'next/link';
import React from 'react';

// --- Helper Component: MoneyFormatter (Defined internally for self-containment) ---
const formatInLakhCrore = (num: number): string => {
    if (isNaN(num)) return 'N/A';
    const [integerPart, fractionalPart] = num.toFixed(2).split('.');
    let lastThree = integerPart.slice(-3);
    let remaining = integerPart.slice(0, -3);
    if (remaining !== '') {
        remaining = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    }
    const formattedIntegerPart = remaining + (remaining ? ',' : '') + lastThree;
    return fractionalPart ? `${formattedIntegerPart}.${fractionalPart}` : formattedIntegerPart;
};

const MoneyFormatter: React.FC<{ amount: number }> = ({ amount }) => {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return <span className="text-gray-400">NPR 0.00</span>;
  }
  return (
    <span className="font-mono text-gray-900 font-semibold" title={`NPR ${amount.toLocaleString()}`}>
      NPR 
      {formatInLakhCrore(amount)}
    </span>
  );
};


// --- Type Definitions ---
type RedFlag = 'Short Deadline' | 'Single Source' | 'Low Bid Margin' | 'None';

interface Tender {
  id: number;
  title: string;
  entity: string; // Procuring Entity
  budget: number; // Estimated amount (NPR)
  deadline: string; // Format: YYYY-MM-DD
  sector: string;
  redFlags: RedFlag[];
}

// --- Mock Data & Logic ---

// Function to simulate red flag detection based on deadline (short deadline means 5 days or less)
const generateRedFlags = (deadlineDateStr: string): RedFlag[] => {
    const today = new Date();
    const deadline = new Date(deadlineDateStr);
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const flags: RedFlag[] = [];
    
    if (diffDays <= 5) {
        flags.push('Short Deadline');
    }
    
    // Randomly add other mock flags for demonstration
    if (Math.random() < 0.2) flags.push('Single Source');
    if (Math.random() < 0.1) flags.push('Low Bid Margin');
    
    return flags.length > 0 ? flags : ['None'];
};

const MOCK_TENDERS: Tender[] = [
  { id: 201, title: 'Reconstruction of Community School Building', entity: 'Ministry of Education', budget: 15000000, deadline: '2025-11-20', sector: 'Education', redFlags: generateRedFlags('2025-11-20') },
  { id: 202, title: 'Procurement of Medical Equipment for Province 1 Hospital', entity: 'Province 1 Health Directorate', budget: 450000000, deadline: '2025-12-15', sector: 'Health', redFlags: generateRedFlags('2025-12-15') },
  { id: 203, title: 'Blacktopping 5km stretch of Rural Road - Phase I', entity: 'Local Municipality, Parsa', budget: 9800000, deadline: '2025-11-22', sector: 'Roads & Transport', redFlags: generateRedFlags('2025-11-22') },
  { id: 204, title: 'Consultancy Service for Hydropower Feasibility Study', entity: 'Nepal Electricity Authority (NEA)', budget: 22000000, deadline: '2026-01-10', sector: 'Energy & Power', redFlags: generateRedFlags('2026-01-10') },
  { id: 205, title: 'IT Systems Upgrade for Land Revenue Office', entity: 'Ministry of Land Management', budget: 35000000, deadline: '2025-11-19', sector: 'Others', redFlags: generateRedFlags('2025-11-19') },
  { id: 206, title: 'Supply and Installation of Solar Street Lights', entity: 'Kathmandu Metropolitan City', budget: 75000000, deadline: '2025-12-05', sector: 'Energy & Power', redFlags: generateRedFlags('2025-12-05') },
];

// --- Sub-Component: Red Flag Indicator ---

/**
 * Shows small, colored badges for any red flags associated with the tender.
 */
const RedFlagIndicator: React.FC<{ flags: RedFlag[] }> = ({ flags }) => {
    if (flags.includes('None') || flags.length === 0) {
        return <span className="text-sm text-gray-400">Clean Bid</span>;
    }
    
    return (
        <div className="flex flex-wrap gap-2">
            {flags.map((flag, index) => {
                let colorClass = 'bg-red-100 text-red-800 border-red-300';
                if (flag === 'Short Deadline') {
                    colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-300';
                }

                return (
                    <span 
                        key={index} 
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${colorClass} transition duration-150`}
                    >
                        {flag}
                    </span>
                );
            })}
        </div>
    );
};


// --- Sub-Component: Tender List Row (Molecule) ---

/**
 * Displays details of a single tender.
 */
const TenderRow: React.FC<{ tender: Tender }> = ({ tender }) => {
    const isFlagged = tender.redFlags.some(flag => flag !== 'None');

    return (
        <Link 
          href={`/tenders/${tender.id}`} 
          className={`block p-5 rounded-xl transition duration-300 transform hover:shadow-lg hover:-translate-y-0.5 
                      ${isFlagged ? 'bg-red-50 border-2 border-red-300' : 'bg-white border border-gray-100'}
                      shadow-md`}
        >
            <div className="md:grid md:grid-cols-12 gap-6 items-center">
                
                {/* Title & Entity (Col 1-4) */}
                <div className="col-span-5 mb-3 md:mb-0">
                    <h3 className="text-xl font-bold text-gray-900 hover:text-green-700 leading-snug">
                        {tender.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{tender.entity}</p>
                </div>

                {/* Budget (Col 5-7) */}
                <div className="col-span-3 mb-3 md:mb-0">
                    <p className="text-xs font-medium text-gray-500">Estimated Budget</p>
                    <MoneyFormatter amount={tender.budget} />
                </div>

                {/* Deadline & Flags (Col 8-10) */}
                <div className="col-span-2 mb-3 md:mb-0">
                    <p className="text-xs font-medium text-gray-500">Closing Date</p>
                    <p className="font-semibold text-gray-800">{new Date(tender.deadline).toLocaleDateString('en-US')}</p>
                    <div className="mt-1">
                        <RedFlagIndicator flags={tender.redFlags} />
                    </div>
                </div>

                {/* Action (Col 11-12) */}
                <div className="col-span-2 flex justify-end">
                    <button
                        className={`w-full md:w-auto px-4 py-2 rounded-lg text-white font-semibold text-sm 
                                    ${isFlagged ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} 
                                    transition duration-150 shadow-md transform hover:scale-[1.03]`}
                        aria-label={`View details for tender ${tender.title}`}
                    >
                        View Bid
                    </button>
                </div>
            </div>
        </Link>
    );
};

// --- Sub-Component: Filter Sidebar ---

const TenderFilters: React.FC = () => {
    const sectorOptions = ['Roads & Transport', 'Energy & Power', 'Education', 'Health', 'Others'];

    return (
        <aside className="lg:w-72 p-4 lg:p-0">
            <div className="bg-white rounded-xl shadow-xl p-6 sticky top-24"> {/* Sticky for desktop */}
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Bolpatra Filters</h2>

                {/* Search Input */}
                <div className="mb-6">
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        Search Tender/Entity
                    </label>
                    <input
                        type="search"
                        id="search"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                        placeholder="e.g., Road, IT, Kathmandu Metro"
                    />
                </div>

                {/* Sector Filter Checkboxes */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Sector</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {sectorOptions.map((option) => (
                            <div key={option} className="flex items-center">
                                <input
                                    id={option}
                                    name="sector"
                                    type="checkbox"
                                    className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                    defaultChecked={option === 'Roads & Transport'}
                                />
                                <label htmlFor={option} className="ml-3 text-sm text-gray-600">
                                    {option}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Red Flag Toggle */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Watchlist</h3>
                    <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg">
                        <input
                            id="red-flag-filter"
                            name="red-flag-filter"
                            type="checkbox"
                            className="h-4 w-4 text-red-600 border-red-300 rounded focus:ring-red-500"
                        />
                        <label htmlFor="red-flag-filter" className="ml-3 text-sm font-medium text-red-800">
                            Show Only Red-Flagged Tenders
                        </label>
                    </div>
                </div>

                {/* Apply Button */}
                <button
                    className="w-full py-2.5 rounded-lg text-white font-semibold bg-blue-600 hover:bg-blue-700 transition duration-150 shadow-md transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    aria-label="Apply Tender Filters"
                >
                    Apply Filters (56 Tenders Found)
                </button>
            </div>
        </aside>
    );
};


// --- Main Page Component ---

/**
 * The main page for the Tender Feed ("Bolpatra").
 * It allows users to filter, search, and view government procurement bids.
 */
export default function TendersPage() {
    const flaggedTendersCount = MOCK_TENDERS.filter(t => !t.redFlags.includes('None')).length;
    
    return (
        <div className="min-h-full py-8 lg:py-12">
        
        {/* Page Header */}
        <header className="mb-8 lg:mb-10 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                Tender Feed <span className="text-blue-600 text-3xl sm:text-4xl font-semibold">(Bolpatra)</span>
            </h1>
            <p className="mt-3 text-xl text-gray-500 max-w-3xl mx-auto">
                All government procurement bids sourced from PPMO, enhanced with **Red Flag** analysis.
            </p>
        </header>

        {/* Main Content Grid: Filters (25%) and List (75%) */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Column 1: Filters */}
            <TenderFilters />

            {/* Column 2: Tender List */}
            <div className="lg:col-span-3 space-y-6">
                
                {/* List Header */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center border-b pb-4 mb-4">
                        <h2 className="text-2xl font-bold text-gray-900">Current Tenders ({MOCK_TENDERS.length})</h2>
                        <span className="text-sm font-medium text-red-600">
                            {flaggedTendersCount} Bids flagged for review
                        </span>
                    </div>

                    {/* Desktop Column Headers */}
                    <div className="hidden md:grid md:grid-cols-12 gap-6 items-center text-xs font-semibold uppercase text-gray-500 pb-2 border-b border-gray-200">
                        <div className="col-span-5">Tender Title & Procuring Entity</div>
                        <div className="col-span-3">Estimated Budget</div>
                        <div className="col-span-2">Closing Date & Flags</div>
                        <div className="col-span-2 text-right">Action</div>
                    </div>
                </div>

                {/* The List of Tenders */}
                <div className="space-y-4">
                {MOCK_TENDERS.map((tender) => (
                    <TenderRow key={tender.id} tender={tender} />
                ))}
                </div>

                {/* Pagination Placeholder */}
                <div className="mt-8 flex justify-center">
                    <nav className="inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                        <button className="relative inline-flex items-center px-4 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                            Previous
                        </button>
                        <button aria-current="page" className="relative inline-flex items-center px-4 py-2 border border-blue-500 bg-blue-50 text-sm font-medium text-blue-600">
                            1
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                            2
                        </button>
                        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                            Next
                        </button>
                    </nav>
                </div>

            </div>
        </div>
        </div>
    );
}