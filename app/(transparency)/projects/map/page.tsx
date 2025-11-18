"use client";
import React from 'react';
import { MapContainerProps , TileLayerProps, MarkerProps, PopupProps} from 'react-leaflet';
import { LocateFixed, MapPinned, DollarSign } from 'lucide-react';
// import { MapContainer } from 'react-leaflet';
// import { TileLayer, Marker, Popup } from 'react-leaflet';
import dynamic from 'next/dynamic';


// --- Types & Sample Data ---
// Type definitions for react-leaflet components
interface MapContainerConfig {
    center: [number, number];
    zoom: number;
    scrollWheelZoom: boolean;
    style: React.CSSProperties;
}

interface TileLayerConfig {
    attribution: string;
    url: string;
}

interface MarkerConfig {
    position: [number, number];
}

interface PopupConfig {
    children: React.ReactNode;
}


interface ProjectLocation {
    id: number;
    title: string;
    coords: [number, number]; // [Latitude, Longitude]
    budget: number; // In NPR
    status: 'Active' | 'Completed' | 'Stalled';
}

// Sample data for development projects in Nepal
const PROJECT_DATA: ProjectLocation[] = [
    {
        id: 1,
        title: "Boudha-Jorpati Road Expansion",
        coords: [27.7335, 85.3615], // Kathmandu
        budget: 550000000,
        status: 'Stalled',
    },
    {
        id: 2,
        title: "Chautara Hospital Upgrade",
        coords: [27.8188, 85.7001], // Sindhupalchowk
        budget: 120000000,
        status: 'Completed',
    },
    {
        id: 3,
        title: "Pokhara Lakefront Sewerage System",
        coords: [28.2097, 83.9875], // Pokhara
        budget: 980000000,
        status: 'Active',
    },
    {
        id: 4,
        title: "Rapti River Irrigation Channel",
        coords: [27.5684, 84.4267], // Chitwan/Narayanghat area
        budget: 450000000,
        status: 'Active',
    },
];

// Nepal's geographic center for initial map view
const NEPAL_CENTER: [number, number] = [27.7, 85.3]; 
const INITIAL_ZOOM = 8;

// --- Utility Components (Simulated) ---

// StatusBadge (from Atoms) - Used to display project status
const StatusBadge = ({ status }: { status: ProjectLocation['status'] }) => {
    let colorClass = '';
    switch (status) {
        case 'Active':
            colorClass = 'bg-green-100 text-green-700 border-green-300';
            break;
        case 'Stalled':
            colorClass = 'bg-red-100 text-red-700 border-red-300';
            break;
        case 'Completed':
            colorClass = 'bg-blue-100 text-blue-700 border-blue-300';
            break;
    }
    return (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${colorClass}`}>
            {status}
        </span>
    );
};

// MoneyFormatter (from Atoms) - Displays budget clearly
const MoneyFormatter = ({ amount }: { amount: number }) => {
    // Basic formatting for NPR in Lakh/Crore style
    if (amount >= 10000000) {
        return `${(amount / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Crore`;
    }
    if (amount >= 100000) {
        return `${(amount / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Lakh`;
    }
    return amount.toLocaleString('en-IN');
};

// --- Map Component (Structural Code using react-leaflet concepts) ---

/* * NOTE: In a real Next.js application, the actual 'react-leaflet' 
 * imports (MapContainer, TileLayer, Marker, Popup) would be external 
 * dependencies and this component would be dynamically imported 
 * using 'next/dynamic' with { ssr: false } to ensure it only runs on the client.
 * For this isolated file, we will define placeholder components 
 * to show the correct structure and then display a static mock.
 */

// const MapComponent = () => {
    
// };

// --- Main Page Component ---

export default function MapPage() {
    // In a real Next.js app, this dynamic import would handle the client-side rendering.
    const DynamicMap = dynamic(async() => {
        const { MapContainer, TileLayer, Marker, Popup } = await import('react-leaflet');
        return ()=>(
        <div className="w-full h-[80vh] rounded-xl shadow-2xl overflow-hidden bg-gray-200 flex items-center justify-center relative">
            <div className="absolute inset-0 z-0" id="leaflet-map-container">
                {/* * In a live environment, this is where the Leaflet map would be mounted. 
                  * The imports below are structural placeholders for react-leaflet components. 
                  * If this were a real environment, they would be imported from 'react-leaflet'.
                  */}
                
                <MapContainer {...({ center: NEPAL_CENTER as [number, number], zoom: INITIAL_ZOOM, scrollWheelZoom: true, style: { height: '100%', width: '100%' } as React.CSSProperties } as any)}>
                    
                    <TileLayer
                        {...({
                            attribution: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
                            url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        } as unknown as TileLayerProps)}
                    />

                    {PROJECT_DATA.map(project => (
                        <Marker key={project.id} position={project.coords}>
                            <Popup>
                                <div className="font-sans">
                                    <h4 className="text-lg font-bold text-gray-800">{project.title}</h4>
                                    <p className="flex items-center text-sm mt-1 text-gray-600">
                                        <MapPinned className="w-4 h-4 mr-1 text-red-500" />
                                        Latitude: {project.coords[0].toFixed(4)}, Longitude: {project.coords[1].toFixed(4)}
                                    </p>
                                    <p className="flex items-center text-sm mt-1 text-gray-600">
                                        <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                                        Budget: <span className="font-semibold ml-1"><MoneyFormatter amount={project.budget} /></span>
                                    </p>
                                    <div className="mt-2">
                                        <StatusBadge status={project.status} />
                                    </div>
                                    <a href={`/projects/${project.id}`} className="mt-3 block text-center text-red-600 hover:text-red-800 text-sm font-medium">
                                        View Project Details →
                                    </a>
                                </div>
                            </Popup>
                        </Marker>
                    ))}

                </MapContainer>
            </div>
            
            {/* Visual Placeholder for the Map */}
            {/* <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center bg-gray-500 bg-opacity-10 backdrop-blur-sm z-10">
                <MapPinned className="w-24 h-24 text-red-600 animate-pulse" />
                <h3 className="text-2xl font-bold text-gray-900 mt-4">
                    Interactive Map Placeholder (Bikas Ko Naksha)
                </h3>
                <p className="text-lg text-gray-700 max-w-md mt-2">
                    The map component is structurally ready to use **React-Leaflet** and **OpenStreetMap**.
                    It is centered over Nepal ({NEPAL_CENTER.join(', ')}).
                    Markers for {PROJECT_DATA.length} sample projects are configured to display status and budget in a popup.
                </p>
            </div> */}
        </div>
    );
    }, { ssr: false });

    return (
        <div className="min-h-screen py-10 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="mb-8 border-b pb-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center">
                            <LocateFixed className="w-8 h-8 mr-3 text-red-600" />
                            Bikas Ko Naksha
                        </h1>
                        <a href="/projects" className="text-red-600 hover:text-red-800 font-medium transition duration-150">
                            ← Back to List View
                        </a>
                    </div>
                    <p className="mt-2 text-lg text-gray-500">
                        Visualizing development projects across Nepal, funded by public resources.
                    </p>
                </header>

                {/* Map Integration (Placeholder is displayed due to single-file environment limitations) */}
                <DynamicMap />

                {/* Map Legend */}
                <div className="mt-6 p-4 bg-white rounded-xl shadow border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Map Legend</h3>
                    <div className="grid grid-cols-3 gap-4 text-sm font-medium">
                        <div className="flex items-center">
                            <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                            <span>Active</span>
                        </div>
                        <div className="flex items-center">
                            <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
                            <span>Completed</span>
                        </div>
                        <div className="flex items-center">
                            <div className="w-4 h-4 rounded-full bg-red-500 mr-2"></div>
                            <span>Stalled / Dispute</span>
                        </div>
                    </div>
                </div>

                {/* Project List Summary */}
                <div className="mt-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Projects on Map ({PROJECT_DATA.length})</h3>
                    <div className="space-y-4">
                        {PROJECT_DATA.map(project => (
                            <div key={project.id} className="p-4 bg-white rounded-xl shadow flex justify-between items-center hover:shadow-lg transition duration-150">
                                <div className="flex items-center space-x-4">
                                    <MapPinned className="w-5 h-5 text-gray-500" />
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{project.title}</p>
                                        <p className="text-sm text-gray-500">
                                            <span className="font-mono">ID: {project.id}</span> | Coords: {project.coords[0]}, {project.coords[1]}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-6">
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-green-700">Budget</p>
                                        <p className="text-base font-bold text-gray-800">
                                            <MoneyFormatter amount={project.budget} />
                                        </p>
                                    </div>
                                    <StatusBadge status={project.status} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}