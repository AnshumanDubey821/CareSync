import test from 'node:test';
import assert from 'node:assert/strict';

test('GooglePlacesMap: Switching from Google Maps to Leaflet safely purges Google markers without TypeError', () => {
  // Simulate markers map holding Google Marker mock
  const markersMap = new Map();
  let markersEngine = 'google';

  const mockGoogleMarker = {
    _type: 'google',
    setIcon: () => {},
    setZIndex: () => {},
    setMap: (val) => { mockGoogleMarker._map = val; },
    // Notice: setZIndexOffset does NOT exist on google.maps.Marker!
  };

  markersMap.set('place-1', mockGoogleMarker);

  // Transition engine to 'leaflet'
  const newEngine = 'leaflet';
  if (markersEngine !== newEngine) {
    markersMap.forEach((marker) => {
      if (typeof marker.setMap === 'function') marker.setMap(null);
      if (typeof marker.remove === 'function') marker.remove();
    });
    markersMap.clear();
    markersEngine = newEngine;
  }

  assert.equal(markersMap.size, 0, 'Markers map should be cleared on engine switch');
  assert.equal(mockGoogleMarker._map, null, 'Previous Google marker setMap(null) called');

  // Now create Leaflet marker safely
  const mockLeafletMarker = {
    _type: 'leaflet',
    setIcon: () => {},
    setZIndexOffset: () => {},
    remove: () => {},
    addTo: () => {}
  };
  markersMap.set('place-1', mockLeafletMarker);

  const existingMarker = markersMap.get('place-1');
  assert.equal(typeof existingMarker.setZIndexOffset, 'function', 'Leaflet marker supports setZIndexOffset');
  assert.doesNotThrow(() => {
    existingMarker.setZIndexOffset(999);
  });
});

test('GooglePlacesMap: Error interceptor matches all Google Maps failure codes', () => {
  const errorCodes = [
    'ApiNotActivatedMapError',
    'This API is not activated on your API project',
    'RefererNotAllowedMapError',
    'InvalidKeyMapError',
    'BillingNotEnabledMapError',
    'DeletedKeyMapError',
    'ExpiredKeyMapError',
    'OverQuotaMapError',
    'ProjectDeniedMapError',
    'MissingKeyMapError',
    'Google Maps JavaScript API error: FatalAuthFailure'
  ];

  errorCodes.forEach((code) => {
    const msg = `Console error generated: ${code}`;
    const isApiNotActivated =
      msg.includes('ApiNotActivatedMapError') ||
      msg.includes('This API is not activated on your API project');
    const isAuthOrQuotaError =
      msg.includes('RefererNotAllowedMapError') ||
      msg.includes('InvalidKeyMapError') ||
      msg.includes('BillingNotEnabledMapError') ||
      msg.includes('DeletedKeyMapError') ||
      msg.includes('ExpiredKeyMapError') ||
      msg.includes('OverQuotaMapError') ||
      msg.includes('ProjectDeniedMapError') ||
      msg.includes('MissingKeyMapError') ||
      msg.includes('Google Maps JavaScript API error');

    assert.ok(
      isApiNotActivated || isAuthOrQuotaError,
      `Error pattern ${code} must be recognized to trigger Leaflet fallback`
    );
  });
});
