import { useState, useEffect, useCallback } from 'react';

export function useGeolocation() {
  const [location, setLocation] = useState({
    lat: 30.8926, // Default Ludhiana coordinates
    lng: 75.8362,
    accuracy: null,
    address: 'Near Model Town Market, Ludhiana, Punjab',
    loading: false,
    error: null
  });

  const reverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        { headers: { 'Accept-Language': 'en' } }
      );
      if (!res.ok) throw new Error('Geocoding service unavailable');
      const data = await res.json();
      return data.display_name || `${data.address?.road || 'Street Road'}, Ward 12, Ludhiana`;
    } catch {
      // Offline or network fallback
      return `GPS Location (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E), Ward 12, Ludhiana`;
    }
  };

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
        loading: false
      }));
      return;
    }

    setLocation((prev) => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = pos.coords.accuracy;
        const address = await reverseGeocode(lat, lng);

        setLocation({
          lat,
          lng,
          accuracy,
          address,
          loading: false,
          error: null
        });
      },
      (err) => {
        setLocation((prev) => ({
          ...prev,
          loading: false,
          error: err.message || 'Unable to retrieve your location. Using default city coordinates.'
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000
      }
    );
  }, []);

  useEffect(() => {
    detectLocation();
  }, [detectLocation]);

  const setManualCoordinates = async (lat, lng, customAddress) => {
    let resolvedAddress = customAddress;
    if (!resolvedAddress) {
      resolvedAddress = await reverseGeocode(lat, lng);
    }
    setLocation({
      lat,
      lng,
      accuracy: 10,
      address: resolvedAddress,
      loading: false,
      error: null
    });
  };

  return {
    ...location,
    detectLocation,
    setManualCoordinates
  };
}
