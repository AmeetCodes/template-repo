import Link from 'next/link';
import React from 'react';
// NOTE: Replaced 'next/link' with a standard 'a' tag to avoid sandbox import errors.
// NOTE: Defined helper components (StatusBadge, MoneyFormatter) internally to resolve path alias errors.

// --- Type Definitions ---
type ProjectStatus = 'Active' | 'Stalled' | 'Completed' | 'Red Flagged';

interface Project {
  id: number;
  title: string;
  contractor: string;
  location: string;
  budget: number; // In NPR
  progress: number; // Percentage (0-100)
  status: ProjectStatus;
}

// --- Helper Component: StatusBadge (Defined internally to fix import error) ---

/**
 * Renders a colored badge based on the project status.
 */
const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => {
    let colorClass = 'bg-gray-100 text-gray-800';
    switch (status) {
        case 'Active':
            colorClass = 'bg-blue-100 text-blue-800';
            break;
        case 'Stalled':
            colorClass = 'bg-yellow-100 text-yellow-800';
            break;
        case 'Completed':
            colorClass = 'bg-green-100 text-green-800';
            break;
        case 'Red Flagged':
            colorClass = 'bg-red-100 text-red-800';
            break;
    }
    return (
        <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
            {status}
        </span>
    );
};

// --- Helper Component: MoneyFormatter (Defined internally to fix import error) ---

/**
 * Formats large amounts into NPR Crores/Arab for readability.
 */
const MoneyFormatter: React.FC<{ amount: number }> = ({ amount }) => {
    // Simple logic: format in Crores/Arabs for large Nepali amounts.
    if (amount >= 10000000000) {
        return <span title={`NPR ${amount.toLocaleString()}`}>{`${(amount / 10000000000).toFixed(2)} Arab`}</span>;
    }
    if (amount >= 10000000) {
        return <span title={`NPR ${amount.toLocaleString()}`}>{`${(amount / 10000000).toFixed(2)} Crore`}</span>;
    }
    return <span title={`NPR ${amount.toLocaleString()}`}>{`NPR ${amount.toLocaleString()}`}</span>;
};


// --- Mock Data ---
const MOCK_PROJECTS: Project[] = [
  { id: 101, title: 'Kathmandu-Terai Fast Track Road', contractor: 'Nepali Army', location: 'Makwanpur, Bagmati Province', budget: 175000000000, progress: 45, status: 'Active' },
  { id: 102, title: 'Pokhara Regional International Airport', contractor: 'China CAMC Engineering', location: 'Pokhara, Gandaki Province', budget: 22000000000, progress: 100, status: 'Completed' },
  { id: 103, title: 'Upper Tamakoshi Hydropower Project', contractor: 'Sinohydro Corporation', location: 'Dolakha, Bagmati Province', budget: 41000000000, progress: 99, status: 'Active' },
  { id: 104, title: 'Dharahara Reconstruction', contractor: 'Raman Construction', location: 'Kathmandu, Bagmati Province', budget: 3500000000, progress: 100, status: 'Completed' },
  { id: 105, title: 'Bhairahawa Airport Expansion', contractor: 'Northwest Civil Aviation', location: 'Rupandehi, Lumbini Province', budget: 15000000000, progress: 70, status: 'Stalled' },
  { id: 106, title: 'Melamchi Water Supply Project Phase II', contractor: 'CMC S.p.A. (Re-bid)', location: 'Sindhupalchowk, Bagmati Province', budget: 31000000000, progress: 15, status: 'Red Flagged' },
];

// --- Sub-Component: Project List Item (Molecule) ---

/**
 * Displays key information about a single project in a clean, card-like format.
 */
const ProjectListItem: React.FC<{ project: Project }> = ({ project }) => {
  return (
    // Replaced <Link> with <a> for sandbox compatibility
    <Link
        href={`/projects/${project.id}`}
        className="block bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5 border border-gray-100"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-gray-800 hover:text-green-700 transition duration-150 leading-snug">
          {project.title}
        </h3>
        {/* StatusBadge is now defined above */}
        <StatusBadge status={project.status as any} /> 
      </div>

      <p className="text-sm text-gray-500 mt-1">{project.location}</p>
      
      <div className="mt-3 text-sm flex justify-between items-center border-t pt-2 border-gray-100">
        <div className="font-medium text-gray-600">
          Budget: {/* MoneyFormatter is now defined above */}
          <MoneyFormatter amount={project.budget} />
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Contractor</p>
          <p className="font-semibold text-gray-700">{project.contractor}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <p className="text-xs font-semibold text-gray-500 mb-1">Progress: {project.progress}%</p>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-green-600 h-2.5 rounded-full transition-all duration-700" 
            style={{ width: `${project.progress}%` }}
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
          ></div>
        </div>
      </div>
    </Link>
  );
};

// --- Sub-Component: Filter Sidebar (Organism) ---

const ProjectFilters: React.FC = () => {
    // Placeholder logic for filter state management
    const filterOptions = ['Roads & Transport', 'Energy & Power', 'Education', 'Health', 'Water Supply'];

    return (
        <aside className="lg:w-72 p-4 lg:p-0">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24"> {/* Sticky for desktop */}
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">Filter Projects</h2>

                {/* Search Input */}
                <div className="mb-6">
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        Search by Project/Contractor
                    </label>
                    <input
                        type="search"
                        id="search"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 transition duration-150"
                        placeholder="e.g., Fast Track, Pokhara Airport"
                    />
                </div>

                {/* Sector Filter Checkboxes */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Sector</h3>
                    <div className="space-y-2">
                        {filterOptions.map((option) => (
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
                
                {/* Budget Range Slider (Simplified) */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Budget Range (NPR)</h3>
                    <input type="range" min="1" max="100" defaultValue="50" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg" />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Low</span>
                        <span>High</span>
                    </div>
                </div>

                {/* Apply Button */}
                <button
                    className="w-full py-2.5 rounded-lg text-white font-semibold bg-green-600 hover:bg-green-700 transition duration-150 shadow-md transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    aria-label="Apply Filters"
                >
                    Apply Filters (120 Projects)
                </button>
            </div>
        </aside>
    );
};

// --- Main Page Component ---

/**
 * The main page for "Bikas Ko Naksha" (The Map of Development).
 * It shows filters, an interactive map placeholder, and a list of tracked projects.
 */
export default function ProjectsPage() {
  return (
    <div className="min-h-full py-8 lg:py-12">
      
      {/* Page Header */}
      <header className="mb-8 lg:mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
          Bikas Ko Naksha <span className="text-green-600 text-3xl sm:text-4xl font-semibold">(The Map)</span>
        </h1>
        <p className="mt-3 text-xl text-gray-500 max-w-3xl mx-auto">
          Visualize public projects, from concept to completion, across Nepal.
        </p>
      </header>

      {/* Main Content Grid: Filters (25%) and Map/List (75%) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Column 1: Filters (visible on all sizes, but stacked on mobile) */}
        <ProjectFilters />

        {/* Column 2: Map and Project List */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Interactive Map Placeholder (Prominent) */}
          <div className="relative bg-gray-200 rounded-xl shadow-2xl h-96 w-full overflow-hidden border-2 border-green-500">
            <div className="flex flex-col items-center justify-center h-full text-gray-700">
                <svg className="w-16 h-16 text-green-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <h3 className="text-xl font-bold">Interactive Map Visualization</h3>
                <p className="text-sm text-gray-500 mt-1">Placeholder for Leaflet/Mapbox integration.</p>
                {/* Replaced <Link> with <a> for sandbox compatibility */}
                <Link href="projects/map" className="mt-4 px-4 py-2 bg-green-500 text-white rounded-full text-sm font-medium hover:bg-green-600 transition">
                    Switch to Fullscreen Map
                </Link>
            </div>
          </div>
          
          {/* Project List */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Filtered Projects ({MOCK_PROJECTS.length})</h2>
                {/* List/Grid View Toggle Placeholder */}
                <div className="text-sm text-gray-500">
                    <button className="p-2 rounded-lg bg-gray-100 text-green-600 font-medium">List View</button>
                    <button className="p-2 rounded-lg hover:bg-gray-100 ml-2">Grid View</button>
                </div>
            </div>
            
            <div className="space-y-4">
              {MOCK_PROJECTS.map((project) => (
                <ProjectListItem key={project.id} project={project} />
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-8 flex justify-center">
                <nav className="inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button className="relative inline-flex items-center px-4 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                        Previous
                    </button>
                    <button aria-current="page" className="relative inline-flex items-center px-4 py-2 border border-green-500 bg-green-50 text-sm font-medium text-green-600">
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
    </div>
  );
}