// frontend/src/components/MapController.js
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

const MapController = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 18); // flyTo provides a smooth animation
    }
  }, [position, map]);
  return null;
};

export default MapController;