import React from 'react';

// NOTE: Using the MoneyFormatter component structure defined in the previous file/component list
// Since we cannot use external imports, we define the necessary helper here for self-containment.

// --- Helper: MoneyFormatter (Simplified for large numbers) ---
const formatInCroreArab = (num: number): string => {
    // For large budget numbers, we'll express them in billions (Arab/Kharba) or trillions (Trillion)
    const TRILLION = 1000000000000;
    const ARAB = 1000000000;

    if (num >= TRILLION) {
        return `${(num / TRILLION).toFixed(2)} Trillion`;
    }
    if (num >= ARAB) {
        return `${(num / ARAB).toFixed(2)} Arab`;
    }
    return `NPR ${num.toLocaleString()}`;
};

const MoneyFormatter: React.FC<{ amount: number, color?: string }> = ({ amount, color = 'text-gray-900' }) => {
    return (
        <span className={`font-extrabold font-mono ${color}`}>
            {formatInCroreArab(amount)}
        </span>
    );
};

// --- Mock Data ---
const CURRENT_FISCAL_YEAR = "2024/25";

const MOCK_BUDGET_STATS = {
    totalRevenue: 1.8e12, // 1.8 Trillion NPR
    totalExpenditure: 1.65e12, // 1.65 Trillion NPR
    budgetDeficit: 0.15e12, // 150 Billion NPR
    growthRate: 4.5, // %
};

const MOCK_EXPENDITURE_BREAKDOWN = [
    { sector: 'Infrastructure & Transport', amount: 450e9, color: 'bg-indigo-600' },
    { sector: 'Education & Human Resources', amount: 320e9, color: 'bg-green-600' },
    { sector: 'Health & Social Security', amount: 280e9, color: 'bg-red-600' },
    { sector: 'Defense & Public Safety', amount: 150e9, color: 'bg-blue-600' },
    { sector: 'Debt Servicing', amount: 120e9, color: 'bg-yellow-600' },
    { sector: 'Local Government Grants', amount: 250e9, color: 'bg-teal-600' },
    { sector: 'Other/Administrative', amount: 80e9, color: 'bg-gray-600' },
];

// Calculate total for percentage calculation
const totalExpenditure = MOCK_EXPENDITURE_BREAKDOWN.reduce((sum, item) => sum + item.amount, 0);


// --- Sub-Component: Key Metric Card ---

const StatCard: React.FC<{ label: string, value: number, unit: string, color: string }> = ({ label, value, unit, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border-l-4" style={{ borderColor: color }}>
        <p className="text-sm font-medium text-gray-500">{label} ({CURRENT_FISCAL_YEAR})</p>
        <div className="mt-1 flex items-center">
            <MoneyFormatter amount={value} color={`text-3xl ${color.replace('bg-', 'text-')}`} />
            <span className="ml-2 text-xl font-semibold text-gray-700">{unit}</span>
        </div>
    </div>
);


// --- Sub-Component: Sectoral Expenditure Chart Placeholder ---

/**
 * A visually compelling, Tailwind-only representation of a Sectoral Expenditure Bar Chart.
 */
const SectoralExpenditureChart: React.FC = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full">
        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Sectoral Expenditure Breakdown</h3>
        <div className="space-y-4">
            {MOCK_EXPENDITURE_BREAKDOWN.map((item, index) => {
                const percentage = (item.amount / totalExpenditure) * 100;
                return (
                    <div key={index} className="flex flex-col">
                        {/* Label and Amount */}
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">{item.sector}</span>
                            <span className="text-sm font-semibold">
                                <MoneyFormatter amount={item.amount} color="text-gray-800" />
                                <span className="text-gray-500 ml-2 text-xs">({percentage.toFixed(1)}%)</span>
                            </span>
                        </div>
                        {/* Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                                className={`${item.color} h-3 rounded-full transition-all duration-700`} 
                                style={{ width: `${percentage}%` }}
                                title={`${item.sector}: ${percentage.toFixed(1)}%`}
                            ></div>
                        </div>
                    </div>
                );
            })}
        </div>
        <p className="text-xs text-gray-400 mt-6 text-center">
            Total Expenditure Tracked: <MoneyFormatter amount={totalExpenditure} color="text-gray-600" />
        </p>
    </div>
);


// --- Sub-Component: Sankey Diagram Placeholder ---

/**
 * A highly simplified, conceptual SVG diagram representing fund flow.
 * Note: This is an abstract visualization, not a true interactive Sankey diagram.
 */
const SankeyFlowPlaceholder: React.FC = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Tax Revenue Flow (The Sankey Diagram)</h3>
        
        <div className="flex justify-between items-center text-gray-700 font-semibold mb-4">
            <span>Source of Funds (Revenue)</span>
            <span>Destination (Expenditure)</span>
        </div>

        <svg viewBox="0 0 1000 400" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sankey Diagram Placeholder of Fund Flow">
            {/* Background Grid for Structure */}
            <rect x="0" y="0" width="1000" height="400" fill="#f9fafb" />
            
            {/* Input Nodes (Revenue) */}
            <rect x="50" y="50" width="100" height="150" fill="#22c55e" rx="10" ry="10" />
            <text x="100" y="125" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="bold">Tax Revenue</text>

            <rect x="50" y="220" width="100" height="80" fill="#f97316" rx="10" ry="10" />
            <text x="100" y="260" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">Foreign Aid</text>

            {/* Output Nodes (Expenditure - Simplified to 3 major targets) */}
            <rect x="850" y="30" width="100" height="100" fill="#3b82f6" rx="10" ry="10" />
            <text x="900" y="85" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">Infrastructure</text>
            
            <rect x="850" y="150" width="100" height="100" fill="#10b981" rx="10" ry="10" />
            <text x="900" y="205" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">Social Sector</text>

            <rect x="850" y="270" width="100" height="80" fill="#a855f7" rx="10" ry="10" />
            <text x="900" y="310" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">Debt/Others</text>

            {/* Sankey Flow Paths (Using simple SVG paths for visual connection) */}
            {/* Tax -> Infrastructure (Strong flow) */}
            <path d="M150 125 C 400 50, 600 50, 850 80" fill="none" stroke="#4ade80" strokeWidth="50" opacity="0.6" />
            
            {/* Tax -> Social Sector (Medium flow) */}
            <path d="M150 125 C 400 150, 600 180, 850 200" fill="none" stroke="#4ade80" strokeWidth="30" opacity="0.6" />
            
            {/* Foreign Aid -> Social Sector (Thin flow) */}
            <path d="M150 260 C 400 240, 600 240, 850 220" fill="none" stroke="#fdba74" strokeWidth="15" opacity="0.6" />

            {/* Tax -> Debt/Others (Thin flow) */}
            <path d="M150 125 C 400 300, 600 320, 850 310" fill="none" stroke="#4ade80" strokeWidth="15" opacity="0.6" />
        </svg>

        <p className="text-xs text-gray-500 mt-4 text-center">
            Conceptual visualization of resource allocation. The width of the flow represents the magnitude of the budget.
        </p>
    </div>
);


// --- Main Page Component ---

/**
 * The main page for "Arthatantra" (Budget Overview).
 * It shows key financial metrics, a fund flow diagram, and sectoral expenditure breakdown.
 */
export default function BudgetPage() {
    const isDeficit = MOCK_BUDGET_STATS.budgetDeficit > 0;
    
    return (
        <div className="min-h-full py-8 lg:py-12">
            
            {/* Page Header */}
            <header className="mb-8 lg:mb-10 text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                    Budget Overview <span className="text-purple-600 text-3xl sm:text-4xl font-semibold">(Arthatantra)</span>
                </h1>
                <p className="mt-3 text-xl text-gray-500 max-w-3xl mx-auto">
                    Visualize the national budget: the flow of your taxes, revenue sources, and major expenditure sectors.
                </p>
            </header>

            {/* Key Metrics Dashboard */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatCard 
                        label="Total Revenue Collected" 
                        value={MOCK_BUDGET_STATS.totalRevenue} 
                        unit="NPR" 
                        color="bg-green-600" 
                    />
                    <StatCard 
                        label="Total Planned Expenditure" 
                        value={MOCK_BUDGET_STATS.totalExpenditure} 
                        unit="NPR" 
                        color="bg-blue-600" 
                    />
                    <div className="md:col-span-1">
                        <StatCard 
                            label={isDeficit ? "Budget Deficit" : "Budget Surplus"} 
                            value={Math.abs(MOCK_BUDGET_STATS.budgetDeficit)} 
                            unit="NPR" 
                            color={isDeficit ? "bg-red-600" : "bg-teal-600"} 
                        />
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-500">
                        <p className="text-sm font-medium text-gray-500">Economic Growth Rate</p>
                        <p className="mt-1 text-4xl font-extrabold text-yellow-600">{MOCK_BUDGET_STATS.growthRate}%</p>
                    </div>
                </div>
            </div>

            {/* Visualization Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
                
                {/* Column 1 & 2: Sankey Flow Diagram */}
                <div className="lg:col-span-2">
                    <SankeyFlowPlaceholder />
                </div>
                
                {/* Column 3: Sectoral Expenditure Chart */}
                <div className="lg:col-span-1">
                    <SectoralExpenditureChart />
                </div>
            </div>

            {/* Further Context/Data Tables Placeholder */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="bg-gray-100 p-6 rounded-xl border-2 border-dashed border-gray-300 text-center">
                    <p className="text-gray-600 font-medium">
                        Detailed breakdown of revenue sources (Tax, Non-Tax, Grants) and historical trends will be displayed here.
                    </p>
                </div>
            </div>

        </div>
    );
}