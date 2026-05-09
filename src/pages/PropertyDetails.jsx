import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import CircularProgress from '@mui/material/CircularProgress';
import StarIcon from '@mui/icons-material/Star';
import WifiIcon from '@mui/icons-material/Wifi';
import KitchenIcon from '@mui/icons-material/Kitchen';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import PoolIcon from '@mui/icons-material/Pool';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { useProperties } from '../hooks/useProperties';
import { formatPrice, calculateTotalPrice, getNightCount } from '../utils/helpers';
import { useSearch } from '../context/SearchContext';

const amenityIcons = {
  WiFi: <WifiIcon fontSize="small" />,
  Kitchen: <KitchenIcon fontSize="small" />,
  'Air conditioning': <AcUnitIcon fontSize="small" />,
  Parking: <LocalParkingIcon fontSize="small" />,
  Pool: <PoolIcon fontSize="small" />,
  Gym: <FitnessCenterIcon fontSize="small" />,
};

function PropertyDetails() {
  const { id } = useParams();
  const { getProperty, loading } = useProperties();
  const { checkIn, checkOut } = useSearch();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getProperty(id);
      setProperty(data);
    }
    load();
  }, [id, getProperty]);

  if (loading || !property) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  const nights = getNightCount(checkIn, checkOut);
  const totalPrice = calculateTotalPrice(property.price, checkIn, checkOut);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>{property.title}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <StarIcon sx={{ fontSize: 16 }} />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{property.rating}</Typography>
        <Typography variant="body2" color="text.secondary">· {property.reviewCount} reviews</Typography>
        <Typography variant="body2" color="text.secondary">
          · {property.location?.city}, {property.location?.state}
        </Typography>
      </Box>

      {/* Photo */}
      <Box sx={{ borderRadius: 3, overflow: 'hidden', mb: 4, height: 400 }}>
        <img src={property.images?.[0]} alt={property.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {/* Host Info */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {property.propertyType} hosted by {property.host?.name}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''} · {property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''} · {property.maxGuests} guests
              </Typography>
            </Box>
            <Avatar sx={{ width: 56, height: 56, bgcolor: '#FF5A5F', fontSize: '1.5rem' }}>
              {property.host?.name?.[0]}
            </Avatar>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Description */}
          <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>{property.description}</Typography>

          <Divider sx={{ my: 3 }} />

          {/* Amenities */}
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>What this place offers</Typography>
          <Grid container spacing={1} sx={{ mb: 3 }}>
            {property.amenities?.map((amenity) => (
              <Grid item xs={6} key={amenity}>
                <Chip
                  icon={amenityIcons[amenity] || null}
                  label={amenity}
                  variant="outlined"
                  sx={{ width: '100%', justifyContent: 'flex-start', py: 2.5, borderRadius: 2 }}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Booking Card */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3, position: 'sticky', top: 100 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>{formatPrice(property.price)}</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ ml: 0.5 }}>/ night</Typography>
            </Box>

            <Box sx={{ border: '1px solid #ddd', borderRadius: 2, mb: 2 }}>
              <Grid container>
                <Grid item xs={6} sx={{ p: 1.5, borderRight: '1px solid #ddd' }}>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>CHECK-IN</Typography>
                  <Typography variant="body2">{checkIn ? checkIn.toLocaleDateString() : 'Add date'}</Typography>
                </Grid>
                <Grid item xs={6} sx={{ p: 1.5 }}>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>CHECK-OUT</Typography>
                  <Typography variant="body2">{checkOut ? checkOut.toLocaleDateString() : 'Add date'}</Typography>
                </Grid>
              </Grid>
            </Box>

            <Button variant="contained" fullWidth size="large"
              sx={{ background: 'linear-gradient(90deg, #E61E4D, #E31C5F, #D70466)', py: 1.5, borderRadius: 2, fontWeight: 600, fontSize: '1rem' }}>
              {nights > 0 ? 'Reserve' : 'Check availability'}
            </Button>

            {nights > 0 && (
              <Box sx={{ mt: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">{formatPrice(property.price)} × {nights} nights</Typography>
                  <Typography variant="body1">{formatPrice(totalPrice)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">Service fee</Typography>
                  <Typography variant="body1">{formatPrice(totalPrice * 0.12)}</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Total</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{formatPrice(totalPrice * 1.12)}</Typography>
                </Box>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default PropertyDetails;
