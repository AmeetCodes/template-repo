// Server Component for the Homepage
import Link from 'next/link';

// Mock Data for demonstration
const MOCK_STATS = [
  { label: 'Total Budget Tracked', value: 'NPR 1.5 Trillion', description: 'Across 14 Provinces and 753 Local Units.' },
  { label: 'Active Projects Monitored', value: '4,521', description: 'Development projects currently in progress.' },
  { label: 'Whistleblower Reports Filed', value: '1,012', description: 'Reports submitted to SatyaTathya since launch.' },
];

const MOCK_REPORTS = [
    { id: 1, title: 'Bridge project stall in Bagmati', status: 'Pending Verification', location: 'Dhading, Bagmati' },
    { id: 2, title: 'Substandard road material used', status: 'Verified', location: 'Pokhara, Gandaki' },
    { id: 3, title: 'Ghost project payment flagged', status: 'Under Investigation', location: 'Bhairahawa, Lumbini' },
];

const HeroSection = () => (
    <section className="relative bg-green-700 text-white py-20 overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10 bg-[url('https://placehold.co/1200x600/ffffff/000000?text=Map+Pattern')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                Third Eye: Your Money, Our Reality
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl font-light text-green-200">
                Connecting official government budget and tender data with real-time, ground-truthed project progress.
            </p>
            <div className="mt-10 flex justify-center space-x-4">
                <Link
                    href="/satya-tathya/submit"
                    className="px-8 py-3 border border-transparent text-base font-medium rounded-full text-green-700 bg-white hover:bg-gray-100 transition duration-150 shadow-lg transform hover:scale-105"
                >
                    Report Corruption Now
                </Link>
                <Link
                    href="/projects"
                    className="px-8 py-3 border-2 border-white text-base font-medium rounded-full text-white hover:bg-white hover:text-green-700 transition duration-150 transform hover:scale-105"
                >
                    Explore Projects Map
                </Link>
            </div>
        </div>
    </section>
);

const QuickStatsSection = () => (
    <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">Transparency at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {MOCK_STATS.map((stat, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md border-t-4 border-green-500 transition duration-300 hover:shadow-xl">
                        <p className="text-5xl font-bold text-green-600">{stat.value}</p>
                        <h3 className="mt-3 text-lg font-medium text-gray-900">{stat.label}</h3>
                        <p className="mt-1 text-sm text-gray-500">{stat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const RecentReportsSection = () => (
    <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-extrabold text-gray-900">Recent SatyaTathya Reports</h2>
                <Link href="/satya-tathya/board" className="text-green-600 hover:text-green-800 font-medium transition duration-150">
                    View Wall of Reports &rarr;
                </Link>
            </div>
            <div className="space-y-4">
                {MOCK_REPORTS.map((report) => (
                    <div key={report.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition duration-150">
                        <div className="flex flex-col">
                            <p className="text-lg font-medium text-gray-900">{report.title}</p>
                            <p className="text-sm text-gray-500 mt-1">{report.location}</p>
                        </div>
                        <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                report.status === 'Verified' ? 'bg-blue-100 text-blue-800' :
                                report.status === 'Under Investigation' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                            }`}
                        >
                            {report.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </section>
);


export default function HomePage() {
  return (
    <div className="HomePage">
      <HeroSection />
      <QuickStatsSection />
      <RecentReportsSection />

      {/* Placeholder for the interactive Map/Project list mentioned in the architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center bg-gray-100 p-12 rounded-2xl border-2 border-dashed border-gray-300">
              <h3 className="text-2xl font-semibold text-gray-700">Explore Bikas Ko Naksha</h3>
              <p className="mt-2 text-gray-500">
                  See where development funds are allocated on the interactive map.
              </p>
              <Link
                  href="/projects"
                  className="mt-4 inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700"
              >
                  Go to Map
              </Link>
          </div>
      </section>
    </div>
  );
}