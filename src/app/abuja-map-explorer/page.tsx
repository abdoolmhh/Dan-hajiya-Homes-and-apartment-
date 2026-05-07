
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingFooter from '@/components/landing/LandingFooter';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faDownload, faFilePdf, faBuilding, faRulerCombined, faUser, faCrosshairs } from '@fortawesome/free-solid-svg-icons';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

type ParcelStatus = 'Verified' | 'Flagged' | 'Reserved';
interface Parcel {
  id: string;
  parcelNumber: string;
  owner: string;
  size: number;
  elevation: number;
  zoning: 'Residential A' | 'Residential B' | 'Commercial' | 'Mixed Use';
  status: ParcelStatus;
  position: { top: string; left: string };
  area: string;
}

const mockParcels: Parcel[] = [
  { id: 'p1', parcelNumber: 'NG-ABJ-00123', owner: 'Danhajiya Estates Ltd', size: 2014, elevation: 354, zoning: 'Residential B', status: 'Verified', position: { top: '30%', left: '45%' }, area: "Maitama" },
  { id: 'p2', parcelNumber: 'NG-ABJ-00456', owner: 'Federal Capital Dev.', size: 4500, elevation: 320, zoning: 'Commercial', status: 'Flagged', position: { top: '50%', left: '30%' }, area: "Gwarinpa" },
  { id: 'p3', parcelNumber: 'NG-ABJ-00789', owner: 'Private Owner', size: 1500, elevation: 340, zoning: 'Residential A', status: 'Reserved', position: { top: '65%', left: '60%' }, area: "Wuse" },
  { id: 'p4', parcelNumber: 'NG-ABJ-01011', owner: 'Corporate Holdings Inc.', size: 8000, elevation: 360, zoning: 'Mixed Use', status: 'Verified', position: { top: '40%', left: '75%' }, area: "Asokoro" },
  { id: 'p5', parcelNumber: 'NG-ABJ-01213', owner: 'Danhajiya Estates Ltd', size: 2200, elevation: 335, zoning: 'Residential B', status: 'Verified', position: { top: '75%', left: '40%' }, area: "Garki" },
];

const statusStyles: Record<ParcelStatus, { ring: string; dot: string; text: string; shadow: string }> = {
  Verified: { ring: 'ring-green-500/50', dot: 'bg-green-400', text: 'text-green-400', shadow: 'shadow-green-500/50' },
  Flagged: { ring: 'ring-red-500/50', dot: 'bg-red-400', text: 'text-red-400', shadow: 'shadow-red-500/50' },
  Reserved: { ring: 'ring-yellow-500/50', dot: 'bg-yellow-400', text: 'text-yellow-400', shadow: 'shadow-yellow-500/50' },
};

const ParcelInfoCard = ({ parcel }: { parcel: Parcel | undefined }) => {
  if (!parcel) return null;

  return (
    <Card className="bg-gray-800/80 border-gray-700 text-slate-300 backdrop-blur-md shadow-2xl transition-all duration-500 animate-in fade-in-50 slide-in-from-bottom-5">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
            <CardTitle className="text-lg text-white">Parcel Details</CardTitle>
            <Badge variant="outline" className={`border-current ${statusStyles[parcel.status].text}`}>{parcel.status}</Badge>
        </div>
        <CardDescription className="text-slate-400">{parcel.parcelNumber} - {parcel.area}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-slate-400 flex items-center gap-2"><FontAwesomeIcon icon={faUser} /> Owner</span>
          <span className="font-medium text-white">{parcel.owner}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400 flex items-center gap-2"><FontAwesomeIcon icon={faRulerCombined} /> Size</span>
          <span className="font-medium text-white">{parcel.size.toLocaleString()} sq.m</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400 flex items-center gap-2"><FontAwesomeIcon icon={faBuilding} /> Zoning</span>
          <span className="font-medium text-white">{parcel.zoning}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full border-slate-600 hover:bg-slate-700/50 hover:text-white" disabled>
          <FontAwesomeIcon icon={faDownload} className="mr-2" /> Download Parcel Report (PDF)
        </Button>
      </CardFooter>
    </Card>
  );
};

export default function AbujaMapExplorerPage() {
  const [activeParcelId, setActiveParcelId] = useState(mockParcels[0].id);
  const mapRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveParcelId(prevId => {
        const currentIndex = mockParcels.findIndex(p => p.id === prevId);
        const nextIndex = (currentIndex + 1) % mockParcels.length;
        return mockParcels[nextIndex].id;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activeParcel = mockParcels.find(p => p.id === activeParcelId);

  const handleLaunchMap = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  
  const handleVerificationRequest = () => {
    toast({
        title: "Request Sent (Mock)",
        description: "Your verification request has been submitted to our team.",
    })
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      <LandingHeader />
      <main className="text-slate-200">
        <section className="relative text-center py-20 md:py-32 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-orange-900/20 via-transparent to-gray-900 z-0"></div>
            <div className="container relative z-10">
                <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Explore Verified Abuja Parcels with Smart Map Intelligence</h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300">See ownership, zoning, elevation, and plot details across the capital with smart parcel scanning.</p>
                <Button onClick={handleLaunchMap} size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-white font-bold group">
                    Launch Map Now <FontAwesomeIcon icon={faChevronRight} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
            </div>
        </section>

        <section ref={mapRef} className="py-16 md:py-24">
            <div className="container">
                <div className="grid lg:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="lg:col-span-2">
                        <div className="relative aspect-square w-full max-w-2xl mx-auto rounded-full overflow-hidden bg-gray-800 shadow-2xl shadow-orange-900/20 ring-2 ring-gray-700">
                            <Image src="https://placehold.co/1024x1024.png?text=+" alt="Abuja Map" layout="fill" objectFit="cover" className="opacity-10" data-ai-hint="satellite map abuja dark" data-image-id="abuja-map-background" />
                            {mockParcels.map(parcel => (
                                <div key={parcel.id} className="absolute" style={{ top: parcel.position.top, left: parcel.position.left, transform: 'translate(-50%, -50%)' }}>
                                    <div className={cn("transition-all duration-500", activeParcelId === parcel.id ? 'scale-125 z-10' : 'scale-100 opacity-70')}>
                                        <div className={cn("w-4 h-4 rounded-full ring-2 cursor-pointer flex items-center justify-center", statusStyles[parcel.status].ring)} onClick={() => setActiveParcelId(parcel.id)}>
                                            <div className={cn("w-2 h-2 rounded-full", statusStyles[parcel.status].dot)}></div>
                                        </div>
                                         <div className={cn("absolute inset-0 rounded-full -z-10 animate-pulse", statusStyles[parcel.status].dot, activeParcelId === parcel.id ? 'opacity-30' : 'opacity-0')}></div>
                                    </div>
                                </div>
                            ))}
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                 <FontAwesomeIcon icon={faCrosshairs} className="text-white/10 h-24 w-24" />
                             </div>
                        </div>
                    </div>
                    <div className="w-full">
                        <ParcelInfoCard parcel={activeParcel} />
                    </div>
                </div>
            </div>
        </section>

        <section className="py-16 text-center">
            <div className="container">
                 <Button onClick={handleVerificationRequest} size="lg" className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                    Request Ownership Verification
                </Button>
                <p className="text-xs text-slate-500 mt-4">For registered clients, please <Link href="/login" className="underline hover:text-white">log in</Link> to track your plots.</p>
            </div>
        </section>

      </main>
      <LandingFooter />
    </div>
  );
}
