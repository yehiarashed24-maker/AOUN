import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

export interface MapMarkerItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  coordinates: [number, number];
  href?: string;
  accent?: 'blue' | 'gold';
}

interface LocationMapProps {
  items: MapMarkerItem[];
  heightClass?: string;
  zoom?: number;
}

function createPinIcon(accent: 'blue' | 'gold' = 'blue') {
  const fill = accent === 'gold' ? '#E8B65A' : '#1769AA';
  const stroke = accent === 'gold' ? '#102A43' : '#FFFFFF';
  return L.divIcon({
    className: 'aoun-custom-pin',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:${fill};border:2px solid ${stroke};box-shadow:0 4px 10px rgba(16,42,67,0.28);color:${accent === 'gold' ? '#102A43' : '#FFFFFF'};">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

export const LocationMap: React.FC<LocationMapProps> = ({
  items,
  heightClass = 'h-[420px]',
  zoom = 13,
}) => {
  const { t } = useTranslation();

  const center = useMemo<[number, number]>(() => {
    if (items.length === 0) return [30.0444, 31.2357];
    const lat = items.reduce((sum, i) => sum + i.coordinates[0], 0) / items.length;
    const lng = items.reduce((sum, i) => sum + i.coordinates[1], 0) / items.length;
    return [lat, lng];
  }, [items]);

  const blueIcon = useMemo(() => createPinIcon('blue'), []);
  const goldIcon = useMemo(() => createPinIcon('gold'), []);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#DCE7F2] bg-[#EAF4FC] ${heightClass}`}
    >
      <MapContainer
        center={center}
        zoom={items.length === 1 ? 14 : zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map((item) => (
          <Marker
            key={item.id}
            position={item.coordinates}
            icon={item.accent === 'gold' ? goldIcon : blueIcon}
          >
            <Popup>
              <div className="min-w-[200px] max-w-[240px]">
                <p className="text-xs font-medium text-[#1769AA]">{item.subtitle}</p>
                <p className="mt-1 text-sm font-semibold text-[#102A43] leading-snug">
                  {item.title}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-[#5B6E84]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1769AA]" />
                  <span>{item.meta}</span>
                </p>
                {item.href && (
                  <Link
                    to={item.href}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#1769AA] hover:text-[#102A43]"
                  >
                    {t('common.viewDetails')}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute bottom-3 start-3 z-[400] rounded-md bg-white/95 border border-[#DCE7F2] px-2.5 py-1 text-[11px] text-[#5B6E84]">
        {t('common.mapDemoNote')}
      </div>
    </div>
  );
};
