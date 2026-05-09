import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { formatPrice } from '../../utils/helpers';
import './MapView.css';

function MapView({ properties = [], center = [39.8283, -98.5795], zoom = 4 }) {
  const mapCenter = properties.length > 0 && properties[0].location?.coordinates
    ? [properties[0].location.coordinates.lat, properties[0].location.coordinates.lng]
    : center;

  return (
    <Box className="map-view">
      <MapContainer center={mapCenter} zoom={zoom} className="map-view__container" scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={process.env.REACT_APP_MAP_TILE_URL || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'}
        />
        {properties.map((property) => {
          const coords = property.location?.coordinates;
          if (!coords) return null;
          return (
            <Marker key={property._id} position={[coords.lat, coords.lng]}>
              <Popup>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{property.title}</Typography>
                <Typography variant="body2">{formatPrice(property.price)} / night</Typography>
                <Typography variant="body2" color="text.secondary">
                  ★ {property.rating} ({property.reviewCount} reviews)
                </Typography>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </Box>
  );
}

export default MapView;
