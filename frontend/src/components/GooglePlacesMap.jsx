import React, { useEffect, useRef, useState, useCallback, useMemo, Component } from 'react';
import {
  MapPin,
  Building2,
  Star,
  ExternalLink,
  Stethoscope,
  X,
  Navigation,
  Compass,
  AlertTriangle,
  Info,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Users
} from 'lucide-react';
import { CITY_COORDINATES, findFacilityMeta } from '../constants/medicalFacilities';
import { placeService } from '../services/placeService';
import ClinicalImage from './ClinicalImage';

/**
 * Custom SVG Marker Icon Generator for Google Maps & Leaflet
 */
const createMarkerSvgString = (isSelected = false, isDoctorPractice = false) => {
  // Emerald for verified doctor practice locations, teal for general discovery, rose for selected
  const pinColor = isSelected ? '#e11d48' : isDoctorPractice ? '#059669' : '#0d9488';
  const strokeColor = isSelected ? '#881337' : isDoctorPractice ? '#064e3b' : '#0f172a';
  const scale = isSelected ? 1.25 : 1.0;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${36 * scale}" height="${48 * scale}" viewBox="0 0 36 48">
      <defs>
        <filter id="pin-shadow" x="-20%" y="-10%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.35"/>
        </filter>
      </defs>
      <path d="M18 0 C8.06 0 0 8.06 0 18 C0 29.5 18 48 18 48 C18 48 36 29.5 36 18 C36 8.06 27.94 0 18 0 Z"
            fill="${pinColor}" stroke="${strokeColor}" stroke-width="1.5" filter="url(#pin-shadow)" />
      <circle cx="18" cy="18" r="11" fill="#ffffff" />
      <rect x="15.5" y="10" width="5" height="16" rx="1.5" fill="${pinColor}" />
      <rect x="10" y="15.5" width="16" height="5" rx="1.5" fill="${pinColor}" />
    </svg>
  `;
};

const createGoogleMarkerIcon = (isSelected = false, isDoctorPractice = false) => {
  const svg = createMarkerSvgString(isSelected, isDoctorPractice);
  const scale = isSelected ? 1.25 : 1.0;

  return {
    url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg),
    scaledSize: window.google?.maps?.Size
      ? new window.google.maps.Size(36 * scale, 48 * scale)
      : undefined,
    anchor: window.google?.maps?.Point
      ? new window.google.maps.Point(18 * scale, 48 * scale)
      : undefined
  };
};

const MAP_STYLES = [
  {
    featureType: 'poi.medical',
    elementType: 'geometry',
    stylers: [{ color: '#e8f4fd' }]
  },
  {
    featureType: 'poi.medical',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#0d9488' }]
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#d9e8fb' }]
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#ffffff' }]
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#64748b' }]
  }
];

export class MapErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('MapErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-card text-center space-y-3">
          <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Healthcare Map View Temporarily Unavailable</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            The interactive map canvas encountered a browser initialization issue. You can still browse and select doctors and verified clinics normally below.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const GooglePlacesMap = ({
  places = [],
  selectedPlaceId = null,
  onSelectPlace = () => {},
  onSelectFacilityForDoctorSearch = () => {},
  activeCity = '',
  savedCenter = null,
  savedZoom = null,
  onMapPositionChange = null,
  isLoading = false,
  error = null,
  height = 'h-[440px]',
  title = 'Interactive Clinic & Hospital Map',
  subtitle = 'Real-time healthcare facility markers across Indian metropolitan regions'
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersMapRef = useRef(new Map()); // placeId -> marker instance
  const markersEngineRef = useRef(null); // engine that created current markers ('google' | 'leaflet')
  const infoWindowRef = useRef(null);
  const isMountedRef = useRef(true);
  const isProgrammaticMoveRef = useRef(false);

  const [activeEngine, setActiveEngine] = useState('detecting');
  const [createdMarkersCount, setCreatedMarkersCount] = useState(0);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [isLeafletLoaded, setIsLeafletLoaded] = useState(false);
  const [scriptLoadError, setScriptLoadError] = useState(null);
  const [initError, setInitError] = useState(null);
  const [authError, setAuthError] = useState(false);
  const [apiNotActivated, setApiNotActivated] = useState(false);
  const [activePlace, setActivePlace] = useState(null);
  const [mapType, setMapType] = useState('roadmap');

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  // Intercept Google Maps console errors safely
  useEffect(() => {
    isMountedRef.current = true;
    const originalConsoleError = console.error;
    console.error = (...args) => {
      const msg = args.map((a) => (typeof a === 'string' ? a : a?.message || '')).join(' ');
      if (
        msg.includes('ApiNotActivatedMapError') ||
        msg.includes('This API is not activated on your API project')
      ) {
        if (isMountedRef.current) {
          setApiNotActivated(true);
          setActiveEngine('leaflet');
        }
      } else if (
        msg.includes('RefererNotAllowedMapError') ||
        msg.includes('InvalidKeyMapError') ||
        msg.includes('BillingNotEnabledMapError') ||
        msg.includes('DeletedKeyMapError') ||
        msg.includes('ExpiredKeyMapError') ||
        msg.includes('OverQuotaMapError') ||
        msg.includes('ProjectDeniedMapError') ||
        msg.includes('MissingKeyMapError') ||
        msg.includes('Google Maps JavaScript API error') ||
        msg.includes('Google Maps JavaScript API warning')
      ) {
        if (isMountedRef.current) {
          setAuthError(true);
          setActiveEngine('leaflet');
        }
      }
      originalConsoleError.apply(console, args);
    };

    return () => {
      isMountedRef.current = false;
      console.error = originalConsoleError;
    };
  }, []);

  // Synchronize internal activePlace when selectedPlaceId prop changes
  useEffect(() => {
    if (selectedPlaceId) {
      const match = places.find((p) => p.id === selectedPlaceId);
      if (match) setActivePlace(match);
    } else {
      setActivePlace(null);
    }
  }, [selectedPlaceId, places]);

  // Load Google Maps JS SDK
  useEffect(() => {
    if (!apiKey) {
      setActiveEngine('leaflet');
      return;
    }

    window.gm_authFailure = () => {
      console.warn('Google Maps API authentication failed.');
      if (isMountedRef.current) {
        setAuthError(true);
        setActiveEngine('leaflet');
      }
    };

    if (window.google?.maps?.Map) {
      setIsScriptLoaded(true);
      setActiveEngine((prev) => (prev === 'detecting' ? 'google' : prev));
      return;
    }

    const existingScript = document.getElementById('google-maps-js-sdk');
    if (existingScript) {
      if (window.google?.maps?.Map) {
        setIsScriptLoaded(true);
        setActiveEngine((prev) => (prev === 'detecting' ? 'google' : prev));
      } else {
        existingScript.addEventListener('load', () => {
          if (isMountedRef.current && window.google?.maps?.Map) {
            setIsScriptLoaded(true);
            setActiveEngine((prev) => (prev === 'detecting' ? 'google' : prev));
          }
        });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-maps-js-sdk';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      if (!isMountedRef.current) return;
      if (window.google?.maps?.Map) {
        setIsScriptLoaded(true);
        setActiveEngine((prev) => (prev === 'detecting' ? 'google' : prev));
      } else {
        const checkTimer = setInterval(() => {
          if (!isMountedRef.current) {
            clearInterval(checkTimer);
            return;
          }
          if (window.google?.maps?.Map) {
            clearInterval(checkTimer);
            setIsScriptLoaded(true);
            setActiveEngine((prev) => (prev === 'detecting' ? 'google' : prev));
          }
        }, 50);
        setTimeout(() => {
          clearInterval(checkTimer);
          if (isMountedRef.current && !window.google?.maps?.Map) {
            console.warn('Google Maps SDK timed out; falling back to Leaflet tiles.');
            setActiveEngine('leaflet');
          }
        }, 3000);
      }
    };

    script.onerror = () => {
      if (!isMountedRef.current) return;
      setScriptLoadError('Unable to load Google Maps SDK');
      setActiveEngine('leaflet');
    };

    document.head.appendChild(script);
  }, [apiKey]);

  // Dynamically load Leaflet for guaranteed tile rendering fallback
  useEffect(() => {
    if (activeEngine !== 'leaflet') return;

    if (window.L) {
      setIsLeafletLoaded(true);
      return;
    }

    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const loadLeafletScript = (url, fallbackUrl) => {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = url;
      script.async = true;
      script.onload = () => {
        if (isMountedRef.current) setIsLeafletLoaded(true);
      };
      script.onerror = () => {
        if (fallbackUrl) {
          script.remove();
          loadLeafletScript(fallbackUrl, null);
        } else if (isMountedRef.current) {
          setInitError('Could not load map tile engine.');
        }
      };
      document.head.appendChild(script);
    };

    if (!document.getElementById('leaflet-js')) {
      loadLeafletScript(
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js'
      );
    } else {
      const existing = document.getElementById('leaflet-js');
      if (window.L) {
        setIsLeafletLoaded(true);
      } else {
        existing.addEventListener('load', () => {
          if (isMountedRef.current) setIsLeafletLoaded(true);
        });
      }
    }
  }, [activeEngine]);

  // Determine initial coordinates based on saved position or city
  const determineInitialCoords = useCallback(() => {
    if (savedCenter && typeof savedCenter.lat === 'number' && typeof savedCenter.lng === 'number') {
      return {
        lat: savedCenter.lat,
        lng: savedCenter.lng,
        zoom: typeof savedZoom === 'number' ? savedZoom : 12
      };
    }
    const cityKey = activeCity || 'India';
    return CITY_COORDINATES[cityKey] || CITY_COORDINATES.India;
  }, [savedCenter, savedZoom, activeCity]);

  // Initialize Map Instance (Only on engine readiness or container attach, NOT on activeCity changes)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const initialCoords = determineInitialCoords();

    // ENGINE A: GOOGLE MAPS
    if (activeEngine === 'google' && isScriptLoaded && window.google?.maps?.Map && !authError && !apiNotActivated) {
      try {
        // Clean container before first mount if needed
        if (mapInstanceRef.current) {
          if (typeof mapInstanceRef.current.remove === 'function') {
            mapInstanceRef.current.remove();
          }
          mapInstanceRef.current = null;
        }
        container.innerHTML = '';

        const map = new window.google.maps.Map(container, {
          center: { lat: initialCoords.lat, lng: initialCoords.lng },
          zoom: initialCoords.zoom,
          styles: MAP_STYLES,
          mapTypeId: mapType,
          mapTypeControl: false,
          streetViewControl: true,
          zoomControl: true,
          fullscreenControl: true
        });

        mapInstanceRef.current = map;

        if (window.google?.maps?.InfoWindow) {
          infoWindowRef.current = new window.google.maps.InfoWindow();
        }

        map.addListener('click', () => {
          if (isMountedRef.current) {
            setActivePlace(null);
            if (infoWindowRef.current) infoWindowRef.current.close();
          }
        });

        // Persist center & zoom when user pans/zooms map
        map.addListener('idle', () => {
          if (!isMountedRef.current || isProgrammaticMoveRef.current) return;
          const center = map.getCenter();
          const zoom = map.getZoom();
          if (center && onMapPositionChange) {
            onMapPositionChange({ lat: center.lat(), lng: center.lng() }, zoom);
          }
        });

        setTimeout(() => {
          if (isMountedRef.current && window.google?.maps?.event) {
            window.google.maps.event.trigger(map, 'resize');
          }
        }, 150);
      } catch (err) {
        console.warn('Google Maps init failed, switching to OpenStreetMap tiles:', err);
        if (isMountedRef.current) setActiveEngine('leaflet');
      }
    }

    // ENGINE B: LEAFLET (GUARANTEED REAL TILES)
    if (activeEngine === 'leaflet' && isLeafletLoaded && window.L) {
      try {
        if (mapInstanceRef.current && typeof mapInstanceRef.current.remove === 'function') {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        }
        if (container._leaflet_id) {
          container._leaflet_id = null;
        }
        container.innerHTML = '';

        const L = window.L;
        const map = L.map(container, {
          center: [initialCoords.lat, initialCoords.lng],
          zoom: initialCoords.zoom,
          zoomControl: true
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors • CareSync Healthcare Network'
        }).addTo(map);

        map.on('click', () => {
          if (isMountedRef.current) setActivePlace(null);
        });

        // Persist center & zoom when user pans/zooms map in Leaflet
        map.on('moveend', () => {
          if (!isMountedRef.current || isProgrammaticMoveRef.current) return;
          const center = map.getCenter();
          const zoom = map.getZoom();
          if (center && onMapPositionChange) {
            onMapPositionChange({ lat: center.lat, lng: center.lng }, zoom);
          }
        });

        mapInstanceRef.current = map;

        setTimeout(() => {
          if (isMountedRef.current) map.invalidateSize();
        }, 150);
      } catch (err) {
        console.error('Leaflet initialization failed:', err);
        if (isMountedRef.current) setInitError('Failed to initialize map canvas.');
      }
    }

    // React StrictMode & unmount cleanup
    return () => {
      // Clear markers
      markersMapRef.current.forEach((marker) => {
        try {
          if (marker && typeof marker.setMap === 'function') marker.setMap(null);
          if (marker && typeof marker.remove === 'function') marker.remove();
        } catch (e) {
          // ignore
        }
      });
      markersMapRef.current.clear();
      markersEngineRef.current = null;

      if (mapInstanceRef.current) {
        try {
          if (typeof mapInstanceRef.current.remove === 'function') {
            mapInstanceRef.current.remove();
          } else if (window.google?.maps?.event) {
            window.google.maps.event.clearInstanceListeners(mapInstanceRef.current);
          }
        } catch (e) {
          // ignore
        }
        mapInstanceRef.current = null;
      }

      if (container) {
        if (container._leaflet_id) {
          container._leaflet_id = null;
        }
        container.innerHTML = '';
      }
    };
  }, [activeEngine, isScriptLoaded, isLeafletLoaded, authError, apiNotActivated]);

  // Handle activeCity changes by panning/zooming existing map instance WITHOUT recreating it
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    if (savedCenter) return; // Prioritize preserved user position

    const cityKey = activeCity || (places.length > 0 ? '' : 'India');
    const coords = CITY_COORDINATES[cityKey];
    if (!coords) return;

    isProgrammaticMoveRef.current = true;
    try {
      if (activeEngine === 'google' && typeof mapInstanceRef.current.panTo === 'function') {
        mapInstanceRef.current.panTo({ lat: coords.lat, lng: coords.lng });
        mapInstanceRef.current.setZoom(coords.zoom);
      } else if (activeEngine === 'leaflet' && typeof mapInstanceRef.current.setView === 'function') {
        mapInstanceRef.current.setView([coords.lat, coords.lng], coords.zoom);
      }
    } catch (e) {
      console.warn('Could not update map center on activeCity change:', e);
    } finally {
      setTimeout(() => {
        isProgrammaticMoveRef.current = false;
      }, 300);
    }
  }, [activeCity, activeEngine, savedCenter]);

  // Handle Map Type Toggle for Google Maps
  const toggleMapType = () => {
    if (!mapInstanceRef.current) return;
    if (activeEngine === 'google' && typeof mapInstanceRef.current.setMapTypeId === 'function') {
      const nextType = mapType === 'roadmap' ? 'hybrid' : 'roadmap';
      mapInstanceRef.current.setMapTypeId(nextType);
      setMapType(nextType);
    }
  };

  // Center map on specified coordinates
  const handleRecenter = useCallback(() => {
    if (!mapInstanceRef.current) return;
    const cityKey = activeCity || (places.length > 0 ? '' : 'India');
    const coords = CITY_COORDINATES[cityKey] || CITY_COORDINATES.India;

    isProgrammaticMoveRef.current = true;
    try {
      if (activeEngine === 'google' && typeof mapInstanceRef.current.panTo === 'function') {
        mapInstanceRef.current.panTo({ lat: coords.lat, lng: coords.lng });
        mapInstanceRef.current.setZoom(coords.zoom);
      } else if (activeEngine === 'leaflet' && typeof mapInstanceRef.current.setView === 'function') {
        mapInstanceRef.current.setView([coords.lat, coords.lng], coords.zoom);
      }
      if (onMapPositionChange) {
        onMapPositionChange({ lat: coords.lat, lng: coords.lng }, coords.zoom);
      }
    } catch (e) {
      console.warn('Could not recenter map:', e);
    } finally {
      setTimeout(() => {
        isProgrammaticMoveRef.current = false;
      }, 300);
    }
  }, [activeCity, activeEngine, places, onMapPositionChange]);

  // Filter places that have genuine valid numeric latitude and longitude
  const validPlaces = useMemo(() => {
    return places.filter(
      (p) =>
        p &&
        typeof p.latitude === 'number' &&
        typeof p.longitude === 'number' &&
        !isNaN(p.latitude) &&
        !isNaN(p.longitude) &&
        p.latitude >= -90 &&
        p.latitude <= 90 &&
        p.longitude >= -180 &&
        p.longitude <= 180
    );
  }, [places]);

  // Synchronize Markers (Deltas & Re-use: Avoid wiping and recreating unnecessarily)
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const currentMarkersMap = markersMapRef.current;

    // Purge markers if active engine transitioned between Google Maps and Leaflet
    if (markersEngineRef.current !== activeEngine) {
      currentMarkersMap.forEach((marker) => {
        try {
          if (marker && typeof marker.setMap === 'function') marker.setMap(null);
          if (marker && typeof marker.remove === 'function') marker.remove();
        } catch (e) {
          // ignore
        }
      });
      currentMarkersMap.clear();
      markersEngineRef.current = activeEngine;
    }

    const validPlaceIds = new Set(validPlaces.map((p) => p.id));

    // 1. Remove obsolete markers
    currentMarkersMap.forEach((marker, id) => {
      if (!validPlaceIds.has(id)) {
        try {
          if (marker && typeof marker.setMap === 'function') marker.setMap(null);
          if (marker && typeof marker.remove === 'function') marker.remove();
        } catch (e) {
          // ignore
        }
        currentMarkersMap.delete(id);
      }
    });

    if (validPlaces.length === 0) {
      setCreatedMarkersCount(0);
      if (!savedCenter && activeCity) {
        const c = CITY_COORDINATES[activeCity] || CITY_COORDINATES.India;
        if (activeEngine === 'google' && typeof mapInstanceRef.current.panTo === 'function') {
          mapInstanceRef.current.panTo({ lat: c.lat, lng: c.lng });
          mapInstanceRef.current.setZoom(c.zoom);
        } else if (activeEngine === 'leaflet' && typeof mapInstanceRef.current.setView === 'function') {
          mapInstanceRef.current.setView([c.lat, c.lng], c.zoom);
        }
      }
      return;
    }

    // MODE 1: GOOGLE MAPS MARKERS
    if (activeEngine === 'google' && window.google?.maps?.Marker) {
      try {
        const map = mapInstanceRef.current;
        const bounds = new window.google.maps.LatLngBounds();
        let hasNewMarkers = false;

        validPlaces.forEach((place) => {
          const position = { lat: place.latitude, lng: place.longitude };
          const isSelected = activePlace?.id === place.id;
          const isDocPractice = !!place.isDoctorPractice;

          let existingMarker = currentMarkersMap.get(place.id);
          if (existingMarker && typeof existingMarker.setZIndex === 'function' && typeof existingMarker.setIcon === 'function') {
            // Update icon and zIndex if selection state changed
            existingMarker.setIcon(createGoogleMarkerIcon(isSelected, isDocPractice));
            existingMarker.setZIndex(isSelected ? 999 : isDocPractice ? 50 : 10);
          } else {
            // Remove incompatible marker if present
            if (existingMarker) {
              try {
                if (typeof existingMarker.setMap === 'function') existingMarker.setMap(null);
                if (typeof existingMarker.remove === 'function') existingMarker.remove();
              } catch (e) {
                // ignore
              }
              currentMarkersMap.delete(place.id);
            }

            // Create new marker
            hasNewMarkers = true;
            const marker = new window.google.maps.Marker({
              position,
              map,
              title: place.displayName,
              icon: createGoogleMarkerIcon(isSelected, isDocPractice),
              zIndex: isSelected ? 999 : isDocPractice ? 50 : 10
            });

            marker.addListener('click', () => {
              if (!isMountedRef.current) return;
              setActivePlace(place);
              onSelectPlace(place);
              isProgrammaticMoveRef.current = true;
              map.panTo(position);
              map.setZoom(Math.max(map.getZoom(), 14));
              if (onMapPositionChange) {
                onMapPositionChange(position, Math.max(map.getZoom(), 14));
              }
              setTimeout(() => {
                isProgrammaticMoveRef.current = false;
              }, 300);
            });

            currentMarkersMap.set(place.id, marker);
          }

          bounds.extend(position);
        });

        setCreatedMarkersCount(currentMarkersMap.size);

        // Only auto-fit bounds on initial load if no preserved position is set
        if (!savedCenter && hasNewMarkers) {
          if (currentMarkersMap.size === 1) {
            map.setCenter({ lat: validPlaces[0].latitude, lng: validPlaces[0].longitude });
            map.setZoom(15);
          } else if (currentMarkersMap.size > 1) {
            map.fitBounds(bounds, { top: 60, right: 60, bottom: 60, left: 60 });
          }
        }
      } catch (err) {
        console.error('Error updating Google Map markers:', err);
      }
    }

    // MODE 2: LEAFLET MARKERS (REAL OPENSTREETMAP TILES)
    if (activeEngine === 'leaflet' && window.L && typeof mapInstanceRef.current.addLayer === 'function') {
      try {
        const L = window.L;
        const map = mapInstanceRef.current;
        const latLngs = [];
        let hasNewMarkers = false;

        validPlaces.forEach((place) => {
          const latLng = [place.latitude, place.longitude];
          const isSelected = activePlace?.id === place.id;
          const isDocPractice = !!place.isDoctorPractice;

          const customIcon = L.divIcon({
            className: 'custom-leaflet-marker',
            html: createMarkerSvgString(isSelected, isDocPractice),
            iconSize: isSelected ? [45, 60] : [36, 48],
            iconAnchor: isSelected ? [22, 60] : [18, 48]
          });

          let existingMarker = currentMarkersMap.get(place.id);
          if (existingMarker && typeof existingMarker.setZIndexOffset === 'function' && typeof existingMarker.setIcon === 'function') {
            existingMarker.setIcon(customIcon);
            existingMarker.setZIndexOffset(isSelected ? 999 : isDocPractice ? 50 : 10);
          } else {
            // Remove incompatible marker if present
            if (existingMarker) {
              try {
                if (typeof existingMarker.setMap === 'function') existingMarker.setMap(null);
                if (typeof existingMarker.remove === 'function') existingMarker.remove();
              } catch (e) {
                // ignore
              }
              currentMarkersMap.delete(place.id);
            }

            hasNewMarkers = true;
            const marker = L.marker(latLng, {
              icon: customIcon,
              title: place.displayName,
              zIndexOffset: isSelected ? 999 : isDocPractice ? 50 : 10
            });

            marker.on('click', () => {
              if (!isMountedRef.current) return;
              setActivePlace(place);
              onSelectPlace(place);
              isProgrammaticMoveRef.current = true;
              map.setView(latLng, Math.max(map.getZoom(), 14));
              if (onMapPositionChange) {
                onMapPositionChange({ lat: place.latitude, lng: place.longitude }, Math.max(map.getZoom(), 14));
              }
              setTimeout(() => {
                isProgrammaticMoveRef.current = false;
              }, 300);
            });

            marker.addTo(map);
            currentMarkersMap.set(place.id, marker);
          }

          latLngs.push(latLng);
        });

        setCreatedMarkersCount(currentMarkersMap.size);

        if (!savedCenter && hasNewMarkers) {
          if (latLngs.length === 1) {
            map.setView(latLngs[0], 15);
          } else if (latLngs.length > 1) {
            const bounds = L.latLngBounds(latLngs);
            map.fitBounds(bounds, { padding: [50, 50] });
          }
        }
        map.invalidateSize();
      } catch (err) {
        console.error('Error updating Leaflet markers:', err);
      }
    }
  }, [validPlaces, activePlace, activeEngine, activeCity, savedCenter, onSelectPlace, onMapPositionChange]);

  return (
    <div className="bg-white rounded-lg border border-slate-200/90 shadow-card overflow-hidden">
      {/* Map Card Header Toolbar */}
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center border border-primary-200 shadow-xs shrink-0">
            <Compass className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight">
                {title}
              </h2>
              {createdMarkersCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary-100 text-primary-700 border border-primary-200 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-primary-600" />
                  {createdMarkersCount} Locations Plotted
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{subtitle}</p>
          </div>
        </div>

        {/* Map Control Actions */}
        <div className="flex items-center gap-2">
          {activeEngine === 'google' && (
            <button
              type="button"
              onClick={toggleMapType}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-xs transition-colors"
              title="Toggle Satellite Imagery"
            >
              <Layers className="w-3.5 h-3.5 text-primary-600" />
              <span className="hidden sm:inline">
                {mapType === 'roadmap' ? 'Satellite' : 'Map'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRecenter}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-xs transition-colors"
            title="Recenter Map"
          >
            <Navigation className="w-3.5 h-3.5 text-primary-600" />
            <span className="hidden sm:inline">Recenter</span>
          </button>

          {activeCity && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              {activeCity}
            </span>
          )}
        </div>
      </div>

      {/* GCP Setup Alert when Maps JavaScript API needs activation */}
      {(apiNotActivated || authError) && (
        <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold">Google Cloud Notice: </span>
            <span>
              <strong>Places API (New)</strong> is active and delivering verified medical facility coordinates. To enable Google vector tiles instead of OpenStreetMap tiles, activate{' '}
              <a
                href="https://console.cloud.google.com/apis/library/maps-backend.googleapis.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1"
              >
                Maps JavaScript API in Google Cloud Console
                <ExternalLink className="w-3 h-3 inline" />
              </a>
              .
            </span>
          </div>
        </div>
      )}

      {/* Main Map Canvas Area with guaranteed non-zero measurable dimensions */}
      <div
        className={`relative w-full ${height} bg-slate-100 overflow-hidden`}
        style={{ minHeight: '420px' }}
      >
        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/75 backdrop-blur-xs z-30 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
            <span className="text-xs font-bold text-slate-900">
              Loading medical center coordinates across India...
            </span>
          </div>
        )}

        {/* Map Canvas Div with explicit absolute stretch to prevent grey collapse */}
        <div
          ref={mapContainerRef}
          className="w-full h-full"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            height: '100%',
            minHeight: '420px',
            zIndex: 1
          }}
        />

        {/* Floating Active Place Details Card (Overlay) */}
        {activePlace && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md bg-white/95 backdrop-blur-md rounded-lg border border-slate-200 shadow-sm p-4 z-20 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {(() => {
                  const { src, fallbackSrc } = placeService.getFacilityImage(activePlace, 160);
                  return (
                    <ClinicalImage
                      src={src}
                      fallbackSrc={fallbackSrc}
                      alt={`${activePlace.displayName} facility`}
                      name={activePlace.displayName}
                      className="w-14 h-14 rounded-md shrink-0"
                      objectPosition="object-center"
                      loading="eager"
                    />
                  );
                })()}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {activePlace.isDoctorPractice ? (
                      <span className="text-[10px] font-semibold  text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        CareSync Hospital Hub
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold  text-primary-600 bg-primary-50 px-2 py-0.5 rounded border border-primary-100">
                        {activePlace.primaryType ? activePlace.primaryType.replace(/_/g, ' ') : 'Hospital'}
                      </span>
                    )}

                    {activePlace.rating && (
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-amber-600 flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {activePlace.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <h4 title={activePlace.displayName} className="font-semibold text-slate-900 text-xs sm:text-sm mt-1 leading-snug truncate max-w-[16rem]">
                    {activePlace.displayName}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {activePlace.formattedAddress}
                  </p>
                  {(() => {
                    const meta = findFacilityMeta(activePlace);
                    if (!meta) return null;
                    return (
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-500">
                        <span className="font-mono tabular-nums text-slate-700">{meta.facilityCode}</span>
                        {meta.accreditation && <span className="font-mono tabular-nums">{meta.accreditation}</span>}
                        {meta.beds ? <span className="font-mono tabular-nums">{meta.beds} beds</span> : null}
                      </p>
                    );
                  })()}
                  {typeof activePlace.latitude === 'number' && typeof activePlace.longitude === 'number' && (
                    <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                      {activePlace.latitude.toFixed(4)}° N, {activePlace.longitude.toFixed(4)}° E
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePlace(null)}
                className="text-slate-400 hover:text-slate-900 p-1 rounded-lg hover:bg-slate-100 transition-colors"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Doctors Practicing Here Section */}
            {activePlace.isDoctorPractice && activePlace.doctors && activePlace.doctors.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-900 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-primary-600" />
                  {activePlace.doctorCount} Verified Specialist{activePlace.doctorCount > 1 ? 's' : ''} Practicing Here:
                </span>
                <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
                  {activePlace.doctors.map((d) => (
                    <div
                      key={d.id}
                      className="p-1.5 rounded-lg bg-ice-50/70 border border-slate-100 flex items-center justify-between text-[11px]"
                    >
                      <div className="min-w-0 pr-2">
                        <span className="font-bold text-slate-900 truncate block">{d.fullName}</span>
                        <span className="text-[10px] text-slate-500">{d.specialization}</span>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-primary-700 text-[10px] shrink-0">
                        ₹{Number(d.consultationFee || 500).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions inside Floating Card */}
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              {activePlace.googleMapsUri ? (
                <a
                  href={activePlace.googleMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-primary-600 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
              ) : (
                <span className="text-[10px] text-slate-400">CareSync Partner</span>
              )}

              <button
                type="button"
                onClick={() => {
                  onSelectFacilityForDoctorSearch(activePlace.displayName);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary-600 hover:bg-navy-900 text-white font-bold text-xs shadow-xs transition-colors"
              >
                <Stethoscope className="w-3 h-3" />
                <span>{activePlace.isDoctorPractice ? 'View Doctor Slots' : 'Filter Doctors Here'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Empty Places Notice */}
        {!isLoading && validPlaces.length === 0 && !error && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-4 z-10">
            <div className="bg-white/95 backdrop-blur-xs p-4 rounded-lg border border-slate-200 shadow-sm text-center max-w-sm pointer-events-auto space-y-1">
              <Building2 className="w-6 h-6 text-slate-400 mx-auto" />
              <h4 className="text-xs font-bold text-slate-900">No Facilities in Current View</h4>
              <p className="text-[11px] text-slate-500">
                Select another city chip or clear your filters to view healthcare markers across India.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Map Card Footer with Live Coordinates & Powered By Badge */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-semibold text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> NMC &amp; Google Verified Coordinates
          </span>
          {createdMarkersCount > 0 && (
            <span className="text-slate-400">
              • {createdMarkersCount} verified locations plotted across India
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-[10px]">
            {activeEngine === 'google'
              ? 'Maps JavaScript API • Places API (New)'
              : 'Interactive OpenStreetMap Tiles • Places API (New)'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GooglePlacesMap;
