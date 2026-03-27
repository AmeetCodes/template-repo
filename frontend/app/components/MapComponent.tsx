'use client';

import React, { useEffect, useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

// Dynamic import for Leaflet (prevent SSR issues)
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const CircleMarker = dynamic(() => import('react-leaflet').then(m => m.CircleMarker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

const DISTRICT_COORDS: Record<string, [number, number]> = {
    'Kathmandu': [27.7172, 85.3240],
    'Pokhara': [28.2096, 83.9856],
    'Lalitpur': [27.6710, 85.3240],
    'Bhaktapur': [27.6710, 85.4298],
    'Biratnagar': [26.4525, 87.2718],
    'Bharatpur': [27.6833, 84.4333],
    'Butwal': [27.7006, 83.4484],
    'Birgunj': [27.0130, 84.8773],
    'Dharan': [26.8123, 87.2831],
    'Hetauda': [27.4267, 85.0333],
    'Janakpur': [26.7271, 85.9229],
    'Nepalgunj': [28.0500, 81.6167],
    'Banke': [28.0500, 81.6167],
    'Itahari': [26.6667, 87.2833],
};

interface MapProps {
    tenders: any[];
    height?: string;
    zoom?: number;
    showLegend?: boolean;
}

export const MapComponent: React.FC<MapProps> = ({ tenders, height = '400px', zoom = 7, showLegend = true }) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const districtStats = useMemo(() => {
        const stats: Record<string, { count: number }> = {};
        tenders.forEach(t => {
            const d = t.district || 'Unknown';
            if (!stats[d]) stats[d] = { count: 0 };
            stats[d].count += 1;
        });
        return stats;
    }, [tenders]);

    if (!isMounted) return <div style={{ height }} className="bg-slate-100 animate-pulse rounded-2xl" />;

    return (
        <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner" style={{ height }}>
            <MapContainer 
                // @ts-ignore
                center={[28.3949, 84.1240]} 
                zoom={zoom} 
                className="h-full w-full z-10"
                scrollWheelZoom={false}
            >
                <TileLayer
                    // @ts-ignore
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                
                {Object.entries(districtStats).map(([district, data]) => {
                    const coords = DISTRICT_COORDS[district];
                    if (!coords) return null;

                    return (
                        <CircleMarker
                            key={district}
                            // @ts-ignore
                            center={coords}
                            radius={Math.min(25, 6 + data.count * 1.5)}
                            pathOptions={{
                                fillColor: data.count > 10 ? '#ef4444' : '#0d9488',
                                color: 'white',
                                weight: 2,
                                fillOpacity: 0.8
                            }}
                        >
                            <Popup>
                                <div className="p-2 min-w-[150px]">
                                    <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-1 mb-2">{district}</h3>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Live Tenders</span>
                                        <span className="font-black text-teal-600">{data.count}</span>
                                    </div>
                                </div>
                            </Popup>
                        </CircleMarker>
                    );
                })}
            </MapContainer>

            {showLegend && (
                <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur p-3 rounded-xl shadow-lg border border-slate-200">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-teal-600"></div>
                            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tighter">Normal</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tighter">Active</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
