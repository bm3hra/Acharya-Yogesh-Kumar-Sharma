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
          background="#1D44B8"
          borderColor="#E1B941"
          glyphColor="#EBD183"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#121C3A] font-sans">
            <p className="font-display text-base font-semibold text-[#1D44B8]">
              {OFFICE_INFO.acharyaName}
            </p>
            <p className="text-xs text-[#4A5578] mt-1 leading-relaxed">
              {OFFICE_INFO.addressLine1}
              <br />
              {OFFICE_INFO.addressLine2}
            </p>
            <div className="mt-2.5 pt-2 border-t border-[#DCE3F2] flex items-center justify-between gap-3 text-xs">
              <a
                href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                className="font-mono font-medium text-[#121C3A] hover:text-[#1D44B8] tabular-nums"
              >
                {OFFICE_INFO.phoneDisplay}
              </a>
              <a
                href={OFFICE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1D44B8] hover:underline whitespace-nowrap"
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
    <div className="bg-white border border-[#DCE3F2] rounded-xl overflow-hidden">
      {/* Map Controls Header */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#0D1B45] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <MapPin className="w-4 h-4 text-[#E1B941] shrink-0" />
          <span className="font-medium">
            बस्सी नागा, जयपुर-नागौर रोड (SH-2C) · पिन 303706
          </span>
        </div>

        {/* Interactive Map Layer Switcher */}
        <div
          role="tablist"
          aria-label="मानचित्र दृश्य चुनें"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#152863] border border-[#2A428A]"
        >
          {canShowInteractiveMap && (
            <>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'hybrid'}
                onClick={() => setViewMode('hybrid')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'hybrid'
                    ? 'bg-[#4169E1] text-white'
                    : 'text-[#C8D4F5] hover:text-white'
                }`}
              >
                सैटेलाइट मैप
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'roadmap'}
                onClick={() => setViewMode('roadmap')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'roadmap'
                    ? 'bg-[#4169E1] text-white'
                    : 'text-[#C8D4F5] hover:text-white'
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
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'snapshot'
                ? 'bg-[#E1B941] text-[#0D1B45]'
                : 'text-[#C8D4F5] hover:text-white'
            }`}
          >
            <Layers className="w-3 h-3" />
            चिह्नित लोकेशन दृश्य
          </button>
        </div>
      </div>

      {/* Map Viewport with Explicit Height (CF2) */}
      <div className="relative w-full h-[360px] sm:h-[420px] bg-[#EEF2FB]">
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
              alt="ज्योतिष कार्यालय योगेश कुमार शर्मा — ग्राम बस्सी नागा, जयपुर-नागौर रोड का सैटेलाइट मानचित्र"
              referrerPolicy="no-referrer"
              onError={() => setSnapshotError(true)}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1B45]/92 via-[#0D1B45]/55 to-transparent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#EBD183] font-mono tabular-nums">
                  {OFFICE_INFO.coordinates.lat.toFixed(6)}° N,{' '}
                  {OFFICE_INFO.coordinates.lng.toFixed(6)}° E
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  योगेश कुमार शर्मा · राजकीय वरिष्ठ उपाध्याय संस्कृत विद्यालय के पास, बस्सी नागा
                </p>
              </div>
              <a
                href={OFFICE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                Google Maps खोलें
              </a>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EEF2FB]">
            <MapPin className="w-10 h-10 text-[#1D44B8] mb-3" />
            <p className="font-display text-lg text-[#121C3A]">{OFFICE_INFO.fullTitle}</p>
            <p className="text-sm text-[#4A5578] mt-1">{OFFICE_INFO.fullAddress}</p>
            <a
              href={OFFICE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-xs font-medium transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              Google Maps पर लोकेशन देखें
            </a>
          </div>
        )}
      </div>

      {/* Bottom Quick-Action Bar */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#FCF8EB] border-t border-[#EBD183]/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-[#4A5578]">
          प्रमुख पहचान:{' '}
          <strong className="text-[#121C3A]">
            राजकीय वरिष्ठ उपाध्याय संस्कृत विद्यालय व जयपुर-नागौर रोड (SH-2C) के पास
          </strong>
        </span>
        <div className="flex items-center gap-4">
          <a
            href={`tel:+91${OFFICE_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1 font-medium text-[#121C3A] hover:text-[#1D44B8] whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#B8921D]" />
            मार्ग सहायता: {OFFICE_INFO.phoneDisplay}
          </a>
          <a
            href={OFFICE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1D44B8] hover:text-[#4169E1] whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5" />
            नेविगेशन शुरू करें
          </a>
        </div>
      </div>
    </div>
  );
};
