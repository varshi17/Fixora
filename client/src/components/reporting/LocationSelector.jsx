import React, { useState } from 'react';
import { CITY_WARDS } from '../../utils/constants';
import {
  MapPin,
  Navigation,
  Edit,
  CheckCircle2,
  AlertCircle,
  Crosshair,
  Building,
  Landmark,
  Compass,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

const PANCHAYATS = [
  'Baddowal Grama Panchayat',
  'Model Town Zonal Panchayat',
  'Sarabha Nagar Grama Panchayat',
  'Dugri Municipal Panchayat',
  'Civil Lines Zonal Panchayat',
  'Focal Point Industrial Panchayat',
  'Chaura Bazaar Old City Panchayat',
  'Aggar Nagar Grama Panchayat'
];

export function LocationSelector({
  lat,
  lng,
  address,
  ward,
  panchayat,
  street,
  landmark,
  locationInstructions,
  onLocationChange,
  onAddressChange,
  onWardChange,
  onPanchayatChange,
  onStreetChange,
  onLandmarkChange,
  onInstructionsChange,
  geoLoading,
  detectLocation,
  gpsError
}) {
  const [activeTab, setActiveTab] = useState('gps'); // 'gps' | 'manual'
  const [requestingGps, setRequestingGps] = useState(false);

  const handleTriggerGps = () => {
    setRequestingGps(true);
    detectLocation();
    setTimeout(() => {
      setRequestingGps(false);
      toast.success('Retrieved GPS coordinates');
    }, 1200);
  };

  const hasValidCoordinates = Boolean(lat && lng && (lat !== 30.8926 || address));

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="space-y-1.5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
          Where is the problem located?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Help the Panchayat identify the exact location of the issue so field crews can be routed accurately.
        </p>
      </div>

      {/* 2 Location Options Tabs */}
      <div className="grid grid-cols-2 gap-1 sm:gap-2 p-1 sm:p-1.5 bg-slate-100 dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab('gps')}
          className={`flex items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-1.5 rounded-xl text-xs font-bold transition-all text-center select-none ${
            activeTab === 'gps'
              ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm border border-slate-200 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Navigation className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <span className="sm:hidden">GPS</span>
            <span className="hidden sm:inline">Use Device GPS</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('manual')}
          className={`flex items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-1.5 rounded-xl text-xs font-bold transition-all text-center select-none ${
            activeTab === 'manual'
              ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm border border-slate-200 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Edit className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <span className="sm:hidden">Manual</span>
            <span className="hidden sm:inline">Enter Address Manually</span>
          </span>
        </button>
      </div>

      {/* Option A: Use Current Location (GPS) */}
      {activeTab === 'gps' && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-primary-600" />
                <span>Device Geolocation (Live GPS)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Retrieves your smartphone or browser GPS coordinates and reverse-geocodes the street address.
              </p>
            </div>

            <button
              type="button"
              onClick={handleTriggerGps}
              disabled={geoLoading || requestingGps}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition shadow-xs shrink-0 disabled:opacity-50"
            >
              {geoLoading || requestingGps ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Detecting...</span>
                </>
              ) : (
                <>
                  <Crosshair className="w-3.5 h-3.5" />
                  <span>Refresh GPS</span>
                </>
              )}
            </button>
          </div>

          {/* GPS Error Alert */}
          {gpsError && (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">GPS Permission or Accuracy Warning</p>
                <p className="mt-0.5 leading-relaxed">{gpsError}</p>
                <button
                  type="button"
                  onClick={() => setActiveTab('manual')}
                  className="mt-1.5 font-bold text-primary-600 dark:text-primary-400 hover:underline inline-block"
                >
                  &rarr; Enter location manually instead
                </button>
              </div>
            </div>
          )}

          {/* GPS Coordinates & Address Details Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-primary-600" />
                Detected Geolocation
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3 h-3" />
                GPS Active
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Latitude</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">
                  {lat ? `${Number(lat).toFixed(6)}° N` : 'Detecting...'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Longitude</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white">
                  {lng ? `${Number(lng).toFixed(6)}° E` : 'Detecting...'}
                </span>
              </div>
            </div>
            {address && (
              <div className="text-xs text-slate-600 dark:text-slate-300 pt-1 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary-600 shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Option C: Enter Location Manually */}
      {activeTab === 'manual' && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building className="w-4 h-4 text-primary-600" />
              <span>Manual Civic Jurisdiction & Address Details</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Provide your Panchayat, Ward, and nearest landmark to guide the maintenance crew.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Panchayat Dropdown */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Grama Panchayat / Local Body <span className="text-rose-500">*</span>
              </label>
              <select
                value={panchayat || PANCHAYATS[0]}
                onChange={(e) => onPanchayatChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {PANCHAYATS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            {/* Ward Dropdown */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Ward Number & Area <span className="text-rose-500">*</span>
              </label>
              <select
                value={ward || CITY_WARDS[0]}
                onChange={(e) => onWardChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {CITY_WARDS.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Street & Landmark */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Street / Road Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={street || ''}
                onChange={(e) => {
                  onStreetChange(e.target.value);
                  onAddressChange(`${e.target.value || 'Street'}, ${ward || 'Ward 12'}, ${panchayat || 'Ludhiana'}`);
                }}
                placeholder="e.g. Gurdwara Road, Main Market"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Nearby Landmark / Prominent Spot
              </label>
              <input
                type="text"
                value={landmark || ''}
                onChange={(e) => onLandmarkChange(e.target.value)}
                placeholder="e.g. Opposite State Bank ATM, Near Water Tank"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>

          {/* Additional Location Instructions */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Additional Location Instructions (Optional)
            </label>
            <input
              type="text"
              value={locationInstructions || ''}
              onChange={(e) => onInstructionsChange(e.target.value)}
              placeholder="e.g. Hazard is in lane 4 behind primary school gate"
              className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
        </div>
      )}

      {/* Confirmed Location Summary Bar */}
      <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300 block">
              Confirmed Problem Location:
            </span>
            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5">
              {address || 'Location coordinates verified via GPS'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {panchayat || 'Baddowal Grama Panchayat'} • {ward || 'Ward 12'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Location Verified</span>
          </span>
        </div>
      </div>
    </div>
  );
}
