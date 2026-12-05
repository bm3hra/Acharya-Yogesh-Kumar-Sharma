import React, {useEffect, useState} from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {Navigation, MapPin, Phone, Layers} from 'lucide-react';
import {OFFICE_INFO} from '../data/siteData';

type MapViewMode = 'hybrid' | 'roadmap' | 'snapshot';

const OfficeMarkerWithInfo: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={OFFICE_INFO.coordinates}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={OFFICE_INFO.fullTitle}
      >
        <Pin
          background="#0F52BA"
          borderColor="#FFD700"
          glyphColor="#FFFACD"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0B1F44] font-sans">
            <p className="font-display text-base font-semibold text-[#0F52BA]">
              {OFFICE_INFO.acharyaName}
            </p>
            <p className="text-xs text-[#3A4E73] mt-1 leading-relaxed">
              {OFFICE_INFO.addressLine1}
              <br />
              {OFFICE_INFO.addressLine2}
            </p>
            <div className="mt-2.5 pt-2 border-t border-[#F0E68C] flex items-center justify-between gap-3 text-xs">
              <a
                href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                className="font-mono font-medium text-[#0B1F44] hover:text-[#0F52BA] tabular-nums"
              >
                {OFFICE_INFO.phoneDisplay}
              </a>
              <a
                href={OFFICE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F52BA] hover:underline whitespace-nowrap"
              >
                दिशा देखें →
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const OfficeLocationMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [mapUnavailable, setMapUnavailable] = useState(false);
  const [viewMode, setViewMode] = useState<MapViewMode>(apiKey ? 'hybrid' : 'snapshot');
  const [snapshotError, setSnapshotError] = useState(false);

  useEffect(() => {
    const handleMapError = () => {
      setMapUnavailable(true);
      setViewMode('snapshot');
    };
    window.addEventListener('gmp-map-fallback', handleMapError);
    return () => window.removeEventListener('gmp-map-fallback', handleMapError);
  }, []);

  const canShowInteractiveMap = Boolean(apiKey) && !mapUnavailable;

  return (
    <div className="bg-white border-2 border-[#DAA520] rounded-xl overflow-hidden">
      {/* Map Controls Header */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#093275] text-white border-b-2 border-[#FFD700] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2 text-sm sm:text-base">
          <MapPin className="w-4 h-4 text-[#FFD700] shrink-0 mt-1 sm:mt-0" />
          <span className="font-medium leading-snug">
            ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर (SH-2C) · पिन 303706
          </span>
        </div>

        {/* Interactive Map Layer Switcher */}
        <div
          role="tablist"
          aria-label="मानचित्र दृश्य चुनें"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0F52BA]/70 border border-[#DAA520]/60 self-start sm:self-auto"
        >
          {canShowInteractiveMap && (
            <>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'hybrid'}
                onClick={() => setViewMode('hybrid')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'hybrid'
                    ? 'bg-[#FFD700] text-[#0B1F44]'
                    : 'text-[#FFFACD] hover:text-white'
                }`}
              >
                सैटेलाइट मैप
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'roadmap'}
                onClick={() => setViewMode('roadmap')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'roadmap'
                    ? 'bg-[#FFD700] text-[#0B1F44]'
                    : 'text-[#FFFACD] hover:text-white'
                }`}
              >
                रोड मैप
              </button>
            </>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'snapshot'}
            onClick={() => setViewMode('snapshot')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'snapshot'
                ? 'bg-[#FFD700] text-[#0B1F44]'
                : 'text-[#FFFACD] hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            चिह्नित लोकेशन दृश्य
          </button>
        </div>
      </div>

      {/* Map Viewport with Explicit Height */}
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[440px] bg-[#FFFACD]">
        {viewMode !== 'snapshot' && canShowInteractiveMap ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language="hi"
            region="IN"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={OFFICE_INFO.coordinates}
              defaultZoom={16}
              mapTypeId={viewMode}
              gestureHandling="cooperative"
              streetViewControl={false}
              fullscreenControl={true}
              mapTypeControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              <OfficeMarkerWithInfo />
            </GoogleMap>
          </APIProvider>
        ) : !snapshotError ? (
          <div className="relative w-full h-full">
            <img
              src={OFFICE_INFO.mapSnapshotImage}
              alt="ज्योतिष कार्यालय पंडित योगेश गर्ग शास्त्री जी — ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर का सैटेलाइट मानचित्र"
              referrerPolicy="no-referrer"
              onError={() => setSnapshotError(true)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#093275]/95 via-[#093275]/65 to-transparent p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs sm:text-sm text-[#FFD700] font-mono tabular-nums">
                  {OFFICE_INFO.coordinates.lat.toFixed(6)}° N,{' '}
                  {OFFICE_INFO.coordinates.lng.toFixed(6)}° E
                </p>
                <p className="text-sm sm:text-base font-medium text-white mt-0.5 leading-snug">
                  {OFFICE_INFO.acharyaName} ({OFFICE_INFO.legalName}) · राजकीय वरिष्ठ उपाध्याय
                  संस्कृत विद्यालय के पास, बस्सी नागा, कालवाड़
                </p>
              </div>
              <a
                href={OFFICE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FFD700] hover:bg-[#F0E68C] text-[#0B1F44] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" />
                Google Maps खोलें
              </a>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FFFACD]">
            <MapPin className="w-10 h-10 text-[#0F52BA] mb-3" />
            <p className="font-display text-xl text-[#0B1F44]">{OFFICE_INFO.fullTitle}</p>
            <p className="text-base text-[#3A4E73] mt-1">{OFFICE_INFO.fullAddress}</p>
            <a
              href={OFFICE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white text-sm font-medium transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#FFD700]" />
              Google Maps पर लोकेशन देखें
            </a>
          </div>
        )}
      </div>

      {/* Bottom Quick-Action Bar */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#FFFACD] border-t border-[#DAA520] flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm">
        <span className="text-[#3A4E73] leading-snug">
          प्रमुख पहचान:{' '}
          <strong className="text-[#0B1F44]">
            राजकीय वरिष्ठ उपाध्याय संस्कृत विद्यालय व जयपुर-नागौर रोड (SH-2C) के पास, कालवाड़
          </strong>
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`tel:+91${OFFICE_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F44] hover:text-[#0F52BA] whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#DAA520]" />
            मार्ग सहायता: {OFFICE_INFO.phoneDisplay}
          </a>
          <a
            href={OFFICE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0F52BA] hover:text-[#0B3D8F] whitespace-nowrap"
          >
            <Navigation className="w-4 h-4" />
            नेविगेशन शुरू करें
          </a>
        </div>
      </div>
    </div>
  );
};
